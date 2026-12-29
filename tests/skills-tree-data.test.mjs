import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { buildData } from '../scripts/build-skills-tree-data.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const built = buildData(root);
const generated = JSON.parse(fs.readFileSync(path.join(root, 'skills-tree-data.json'), 'utf8'));

test('generated browser data matches the public repository tree', () => {
  assert.deepEqual(generated, built);
  assert.equal(built.totalSkills, 4627);
  assert.equal(built.totalBranches, 27);
  assert.equal(built.totalFiles, 22273);
});

test('each indexed skill points to real required files and counts the complete tree', () => {
  const skills = built.branches.flatMap((branch) => branch.skills);
  assert.equal(skills.length, 4627);

  for (const skill of skills) {
    assert.equal(skill.actualFiles, skill.files.length, skill.path);
    assert.equal(skill.actualFiles, skill.indexedSupportingFiles + 1, `${skill.path}: this snapshot differs from INDEX.md by one file`);
    assert.ok(skill.files.includes(`${skill.path}/SKILL.md`), skill.path);
    assert.ok(skill.files.includes(`${skill.path}/EXPLANATION-ar.md`), skill.path);

    for (const repositoryPath of skill.files) {
      assert.ok(repositoryPath.startsWith(`${skill.path}/`), repositoryPath);
      assert.ok(!repositoryPath.split('/').includes('..'), repositoryPath);
      assert.ok(fs.statSync(path.join(root, repositoryPath)).isFile(), repositoryPath);
    }
  }
});

test('the reference skill exposes its real nested folders and all 27 branches are present', () => {
  const sample = built.branches.flatMap((branch) => branch.skills).find((skill) => skill.path === 'skills/0-9/007');
  assert.ok(sample, 'expected skills/0-9/007 to be indexed');
  assert.ok(sample.files.some((file) => file.startsWith(`${sample.path}/scripts/`)));
  assert.ok(sample.files.some((file) => file.startsWith(`${sample.path}/references/`)));
  assert.deepEqual(built.branches.map((branch) => branch.name), ['0-9', ...'abcdefghijklmnopqrstuvwxyz']);
});
