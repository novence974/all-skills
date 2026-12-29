const numberFormat = new Intl.NumberFormat('en-US');
const branchTree = document.querySelector('#branch-tree');
const searchInput = document.querySelector('#skill-search');
const searchResult = document.querySelector('#search-result');
const detailContent = document.querySelector('#detail-content');
const breadcrumb = document.querySelector('#breadcrumb');
const zoomValue = document.querySelector('#zoom-value');
let treeScale = 1;
let allSkills = [];
let skillByPath = new Map();

function setText(selector, value) {
  const element = document.querySelector(selector);
  if (element) element.textContent = value;
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function normalizeQuery(value) {
  return value.normalize('NFKC').toLocaleLowerCase().trim();
}

function searchableText(skill) {
  return normalizeQuery(`${skill.name} ${skill.title} ${skill.description} ${skill.path} ${skill.files.join(' ')}`);
}

function makeSkillButton(skill) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'skill-choice';
  button.dataset.skillPath = skill.path;
  button.setAttribute('aria-current', 'false');
  button.setAttribute('aria-label', `${skill.name} — ${skill.title}`);

  const name = makeElement('span', 'skill-choice-name', skill.name);
  const count = makeElement('span', 'skill-choice-meta', `${numberFormat.format(skill.actualFiles)} ملف`);
  button.append(name, count);
  return button;
}

function renderBranches(data) {
  branchTree.replaceChildren();
  const branchNodes = [];

  for (const branch of data.branches) {
    const details = document.createElement('details');
    details.className = 'branch-node';
    details.dataset.branch = branch.name;
    details.open = branch.name === '0-9';

    const summary = document.createElement('summary');
    const name = makeElement('span', 'branch-name', branch.name);
    const count = makeElement('span', 'branch-count', numberFormat.format(branch.skills.length));
    const folder = makeElement('span', 'branch-folder', '▱');
    folder.setAttribute('aria-hidden', 'true');
    summary.append(name, count, folder);

    const list = document.createElement('ul');
    list.className = 'skill-list';
    for (const skill of branch.skills) {
      const item = document.createElement('li');
      item.className = 'skill-item';
      item.dataset.search = searchableText(skill);
      item.append(makeSkillButton(skill));
      list.append(item);
    }

    details.append(summary, list);
    branchTree.append(details);
    branchNodes.push(details);
  }

  const noResults = makeElement('div', 'loading-state', 'لا توجد مهارات مطابقة لهذا البحث.');
  noResults.id = 'no-results';
  noResults.hidden = true;
  branchTree.append(noResults);
  return branchNodes;
}

function makeFileTree(skill) {
  const root = { children: new Map(), file: null };
  for (const repositoryPath of skill.files) {
    const relativePath = repositoryPath.slice(`${skill.path}/`.length);
    const segments = relativePath.split('/');
    let node = root;
    for (let index = 0; index < segments.length; index += 1) {
      const segment = segments[index];
      const isFile = index === segments.length - 1;
      if (!node.children.has(segment)) {
        node.children.set(segment, { children: new Map(), file: null });
      }
      node = node.children.get(segment);
      if (isFile) node.file = repositoryPath;
    }
  }
  return root;
}

function descendantFileCount(node) {
  if (node.file) return 1;
  let count = 0;
  for (const child of node.children.values()) count += descendantFileCount(child);
  return count;
}

function sortedChildren(node) {
  return [...node.children.entries()].sort(([nameA, itemA], [nameB, itemB]) => {
    const directoryDifference = Number(Boolean(itemA.file)) - Number(Boolean(itemB.file));
    if (directoryDifference !== 0) return directoryDifference;
    return nameA.localeCompare(nameB, 'en', { numeric: true, sensitivity: 'base' });
  });
}

function renderFileList(parent, node) {
  const list = makeElement('ul', 'file-children');
  for (const [name, child] of sortedChildren(node)) {
    const item = document.createElement('li');
    if (child.file) {
      const row = makeElement('div', 'file-row');
      if (name === 'SKILL.md' || name === 'EXPLANATION-ar.md') row.dataset.main = 'true';
      const link = document.createElement('a');
      link.href = `./${child.file.split('/').map(encodeURIComponent).join('/')}`;
      link.target = '_blank';
      link.rel = 'noreferrer';
      link.textContent = name;
      link.setAttribute('aria-label', `فتح الملف ${child.file} في تبويب جديد`);
      row.append(link);
      item.append(row);
    } else {
      const folder = document.createElement('details');
      folder.className = 'file-folder';
      folder.open = descendantFileCount(child) <= 10;
      const summary = document.createElement('summary');
      const folderName = makeElement('span', 'file-folder-name', `${name}/`);
      const count = makeElement('span', 'file-folder-count', `${numberFormat.format(descendantFileCount(child))} ملفات`);
      summary.append(folderName, count);
      folder.append(summary);
      renderFileList(folder, child);
      item.append(folder);
    }
    list.append(item);
  }
  parent.append(list);
}

function renderSkill(skill) {
  if (!skill) return;
  document.querySelectorAll('.skill-choice').forEach((button) => {
    button.setAttribute('aria-current', String(button.dataset.skillPath === skill.path));
  });
  const branchNode = document.querySelector(`.branch-node[data-branch="${CSS.escape(skill.branch)}"]`);
  if (branchNode) branchNode.open = true;

  breadcrumb.replaceChildren();
  const rootLabel = makeElement('span', 'breadcrumb-root', 'skills');
  const branchLabel = makeElement('span', '', skill.branch);
  const skillLabel = makeElement('span', '', skill.name);
  breadcrumb.append(rootLabel, makeElement('span', '', '/'), branchLabel, makeElement('span', '', '/'), skillLabel);

  detailContent.replaceChildren();
  const head = makeElement('header', 'skill-head');
  const copy = makeElement('div', 'skill-head-copy');
  const pathLabel = makeElement('div', 'skill-path', skill.path);
  pathLabel.setAttribute('aria-label', `مسار المهارة: ${skill.path}`);
  const title = makeElement('h2', '', skill.name);
  title.id = 'detail-title';
  const translatedTitle = makeElement('p', 'skill-title-meta', skill.title);
  const description = makeElement('p', 'skill-description', skill.description);
  translatedTitle.dir = 'auto';
  description.dir = 'auto';
  copy.append(pathLabel, title, translatedTitle, description);

  const badges = makeElement('div', 'skill-badges');
  const actualBadge = makeElement('span', 'data-badge');
  actualBadge.append(makeElement('b', '', numberFormat.format(skill.actualFiles)), document.createTextNode(' ملف فعلي'));
  const indexedBadge = makeElement('span', 'data-badge');
  indexedBadge.append(makeElement('b', '', numberFormat.format(skill.indexedSupportingFiles)), document.createTextNode(' ملفًا حسب INDEX.md'));
  badges.append(actualBadge, indexedBadge);
  copy.append(badges);
  head.append(copy);

  const card = makeElement('section', 'tree-card');
  card.setAttribute('aria-label', `الملفات الفعلية للمهارة ${skill.name}`);
  const cardHead = makeElement('div', 'tree-card-head');
  cardHead.append(makeElement('strong', '', `${skill.path}/`), makeElement('span', '', `${numberFormat.format(skill.actualFiles)} ملف`));
  const fileTree = makeElement('div', 'file-tree');
  fileTree.style.setProperty('--tree-scale', String(treeScale));
  fileTree.setAttribute('aria-label', `شجرة ملفات ${skill.name}`);
  fileTree.append(makeElement('div', 'file-root-label', skill.path));
  renderFileList(fileTree, makeFileTree(skill));
  card.append(cardHead, fileTree);

  detailContent.append(head, card);
  setText('#source-note', 'المسارات تشير إلى الملفات الأصلية');
}

function applySearch(branchNodes) {
  const query = normalizeQuery(searchInput.value);
  let matchCount = 0;
  for (const branchNode of branchNodes) {
    const items = [...branchNode.querySelectorAll('.skill-item')];
    let branchMatches = 0;
    for (const item of items) {
      const match = !query || item.dataset.search.includes(query);
      item.hidden = !match;
      if (match) branchMatches += 1;
    }
    branchNode.hidden = Boolean(query) && branchMatches === 0;
    if (query && branchMatches > 0) branchNode.open = true;
    matchCount += branchMatches;
  }

  const noResults = document.querySelector('#no-results');
  if (noResults) noResults.hidden = !(query && matchCount === 0);
  searchResult.textContent = query
    ? `${numberFormat.format(matchCount)} نتيجة من ${numberFormat.format(allSkills.length)} مهارة`
    : `${numberFormat.format(allSkills.length)} مهارة في ${numberFormat.format(branchNodes.length)} فرعًا`;
}

function updateZoom(nextScale) {
  treeScale = Math.min(1.5, Math.max(0.75, Math.round(nextScale * 100) / 100));
  const fileTree = document.querySelector('.file-tree');
  if (fileTree) fileTree.style.setProperty('--tree-scale', String(treeScale));
  zoomValue.textContent = `${Math.round(treeScale * 100)}%`;
}

function attachKeyboardNavigation() {
  branchTree.addEventListener('click', (event) => {
    const button = event.target.closest('.skill-choice');
    if (!button) return;
    const skill = skillByPath.get(button.dataset.skillPath);
    if (skill) renderSkill(skill);
  });

  branchTree.addEventListener('keydown', (event) => {
    const button = event.target.closest('.skill-choice');
    if (!button) return;
    const visible = [...branchTree.querySelectorAll('.skill-choice')].filter((choice) => {
      const item = choice.closest('.skill-item');
      const branch = choice.closest('.branch-node');
      return !item.hidden && !branch.hidden && branch.open;
    });
    const index = visible.indexOf(button);
    let nextIndex = null;
    if (event.key === 'ArrowDown') nextIndex = Math.min(visible.length - 1, index + 1);
    if (event.key === 'ArrowUp') nextIndex = Math.max(0, index - 1);
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = visible.length - 1;
    if (nextIndex !== null && visible[nextIndex]) {
      event.preventDefault();
      visible[nextIndex].focus();
    }
  });
}

async function initialize() {
  try {
    const response = await fetch('./skills-tree-data.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    allSkills = data.branches.flatMap((branch) => branch.skills);
    skillByPath = new Map(allSkills.map((skill) => [skill.path, skill]));

    setText('#stat-skills', numberFormat.format(data.totalSkills));
    setText('#stat-branches', numberFormat.format(data.totalBranches));
    setText('#stat-files', numberFormat.format(data.totalFiles));
    setText('#branch-total', numberFormat.format(data.totalBranches));
    setText('#source-note', `${numberFormat.format(data.totalFiles)} ملفًا تحت skills/`);

    const branchNodes = renderBranches(data);
    applySearch(branchNodes);
    attachKeyboardNavigation();
    searchInput.addEventListener('input', () => applySearch(branchNodes));
    document.querySelector('#collapse-branches').addEventListener('click', () => {
      branchNodes.forEach((node) => { node.open = false; });
    });
    document.querySelector('#zoom-out').addEventListener('click', () => updateZoom(treeScale - 0.1));
    document.querySelector('#zoom-in').addEventListener('click', () => updateZoom(treeScale + 0.1));
    document.querySelector('#zoom-reset').addEventListener('click', () => updateZoom(1));
    document.addEventListener('keydown', (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLocaleLowerCase() === 'k') {
        event.preventDefault();
        searchInput.focus();
      }
    });

    const initial = skillByPath.get('skills/0-9/007') || allSkills[0];
    renderSkill(initial);
  } catch (error) {
    branchTree.replaceChildren(makeElement('div', 'error-state', `تعذّر تحميل بيانات المستودع. شغّل خادم المعاينة من جذر المستودع ثم أعد تحميل الصفحة. (${error.message})`));
    detailContent.replaceChildren(makeElement('div', 'error-state', 'بيانات الشجرة غير متاحة؛ تأكد من توليد skills-tree-data.json.'));
    searchResult.textContent = 'تعذّر تحميل بيانات الشجرة.';
  }
}

initialize();
