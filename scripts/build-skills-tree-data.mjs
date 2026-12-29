import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const scriptPath = fileURLToPath(import.meta.url);
const defaultRoot = path.resolve(path.dirname(scriptPath), '..');

function walkFiles(directory, root, found = []) {
  const entries = fs.readdirSync(directory, { withFileTypes: true });
  entries.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));

  for (const entry of entries) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      walkFiles(absolute, root, found);
    } else if (entry.isFile()) {
      found.push(path.relative(root, absolute).split(path.sep).join('/'));
    }
  }
  return found;
}

function parseIndexRow(line, lineNumber) {
  const cells = line.trim().replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim());
  if (cells.length !== 5) {
    throw new Error(`INDEX.md:${lineNumber}: expected 5 table cells, found ${cells.length}`);
  }

  const rank = Number(cells[0]);
  const link = cells[1].match(/^\[([^\]]+)\]\((skills\/(?:0-9|[a-z])\/([^/]+)\/EXPLANATION-ar\.md)\)$/);
  const indexedSupportingFiles = Number(cells[4]);
  if (!Number.isInteger(rank) || !link || !Number.isInteger(indexedSupportingFiles)) {
    throw new Error(`INDEX.md:${lineNumber}: unsupported skill row`);
  }

  return {
    rank,
    name: link[1],
    relativeExplanationPath: link[2],
    folderName: link[3],
    title: cells[2],
    description: cells[3],
    indexedSupportingFiles,
  };
}

export function buildData(root = defaultRoot) {
  const indexPath = path.join(root, 'INDEX.md');
  const skillsRoot = path.join(root, 'skills');
  if (!fs.existsSync(indexPath) || !fs.existsSync(skillsRoot)) {
    throw new Error('Expected INDEX.md and skills/ at the repository root.');
  }

  const lines = fs.readFileSync(indexPath, 'utf8').split(/\r?\n/);
  const rows = [];
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (!line.startsWith('| ') || !line.includes('/EXPLANATION-ar.md)')) continue;
    rows.push(parseIndexRow(line, index + 1));
  }

  const seenPaths = new Set();
  const skills = rows.map((row) => {
    const explanationAbsolutePath = path.resolve(root, row.relativeExplanationPath);
    const skillDirectory = path.dirname(explanationAbsolutePath);
    const skillFolderRelative = path.relative(root, skillDirectory).split(path.sep).join('/');
    const branch = skillFolderRelative.split('/')[1];
    const skillName = skillFolderRelative.split('/')[2];

    if (skillName !== row.folderName || skillName !== row.name || !explanationAbsolutePath.startsWith(`${root}${path.sep}`)) {
      throw new Error(`INDEX.md row ${row.rank} does not match its skill path.`);
    }
    if (!fs.existsSync(explanationAbsolutePath)) {
      throw new Error(`Missing indexed explanation: ${row.relativeExplanationPath}`);
    }
    if (seenPaths.has(skillFolderRelative)) {
      throw new Error(`Duplicate skill folder in INDEX.md: ${skillFolderRelative}`);
    }
    seenPaths.add(skillFolderRelative);

    const files = walkFiles(skillDirectory, root);
    const relativeFiles = files.map((file) => file.slice(`${skillFolderRelative}/`.length));
    if (!relativeFiles.includes('SKILL.md')) {
      throw new Error(`Missing SKILL.md in ${skillFolderRelative}`);
    }
    if (!relativeFiles.includes('EXPLANATION-ar.md')) {
      throw new Error(`Missing EXPLANATION-ar.md in ${skillFolderRelative}`);
    }

    return {
      rank: row.rank,
      name: row.name,
      branch,
      path: skillFolderRelative,
      title: row.title,
      description: row.description,
      indexedSupportingFiles: row.indexedSupportingFiles,
      actualFiles: files.length,
      files,
    };
  });

  const branchOrder = ['0-9', ...'abcdefghijklmnopqrstuvwxyz'];
  for (const entry of fs.readdirSync(skillsRoot, { withFileTypes: true })) {
    if (!entry.isDirectory() || !branchOrder.includes(entry.name)) {
      throw new Error(`Unexpected entry under skills/: ${entry.name}`);
    }
    for (const skillEntry of fs.readdirSync(path.join(skillsRoot, entry.name), { withFileTypes: true })) {
      if (!skillEntry.isDirectory()) {
        throw new Error(`Unexpected entry under skills/${entry.name}/: ${skillEntry.name}`);
      }
      const skillPath = `skills/${entry.name}/${skillEntry.name}`;
      if (!seenPaths.has(skillPath)) throw new Error(`Skill folder missing from INDEX.md: ${skillPath}`);
    }
  }
  const branches = branchOrder
    .map((name) => ({
      name,
      skills: skills.filter((skill) => skill.branch === name),
    }))
    .filter((branch) => branch.skills.length > 0);

  if (skills.length !== seenPaths.size) {
    throw new Error('The index contains duplicate or unaccounted skill folders.');
  }

  return {
    generatedFrom: ['INDEX.md', 'actual files under skills/'],
    totalSkills: skills.length,
    totalBranches: branches.length,
    totalFiles: skills.reduce((sum, skill) => sum + skill.actualFiles, 0),
    branches,
  };
}

export function writeData(root = defaultRoot) {
  const data = buildData(root);
  const outputPath = path.join(root, 'skills-tree-data.json');
  fs.writeFileSync(outputPath, `${JSON.stringify(data)}\n`, 'utf8');
  return { data, outputPath };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const { data, outputPath } = writeData();
  console.log(`Wrote ${path.relative(defaultRoot, outputPath)}: ${data.totalSkills} skills, ${data.totalBranches} branches, ${data.totalFiles} actual files.`);
}
