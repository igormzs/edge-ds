// EDGE-DS hidden-inclusive legacy binding scan. READ-ONLY (restores visibility in finally).
// Paste into one use_figma call per page. Set PAGE_ID; optionally ROOT_IDS to limit scope
// (e.g. one COMPONENT_SET). Manual recursive walk on purpose: findAll() under-traverses.
// Run twice (separate calls) and require two consecutive identical results before claiming zero.

const PAGE_ID = '__PAGE_ID__';           // e.g. '6569:39888'
const ROOT_IDS = [];                      // [] = whole page; else e.g. ['6570:41424']
const ALLOWED = new Set(['EDGE palette', 'Sizing', 'Shape', 'Elevation']);
const MAX_EXAMPLES = 15;

const page = await figma.getNodeByIdAsync(PAGE_ID);
await figma.setCurrentPageAsync(page);   // loadAsync alone misses overrides

const varCache = new Map();
async function varInfo(id) {
  if (varCache.has(id)) return varCache.get(id);
  let info;
  try {
    const v = await figma.variables.getVariableByIdAsync(id);
    if (!v) info = { name: '(missing ' + id + ')', col: '(missing)' };
    else {
      const c = await figma.variables.getVariableCollectionByIdAsync(v.variableCollectionId);
      info = { name: v.name, col: c ? c.name : '(remote)', remote: v.remote };
    }
  } catch (e) { info = { name: '(error ' + id + ')', col: '(error)' }; }
  varCache.set(id, info);
  return info;
}

function variantOf(node) {
  let n = node;
  while (n && n.type !== 'PAGE') {
    if (n.type === 'COMPONENT' && n.parent && n.parent.type === 'COMPONENT_SET') return n.parent.name + ' › ' + n.name;
    if (n.type === 'COMPONENT') return n.name;
    n = n.parent;
  }
  return '(doc chrome)';
}

const tally = new Map();   // key "collection :: var" -> {count, examples[]}
const remoteInstances = [];
const unhidden = [];
let walked = 0;

async function record(node, prop, varId) {
  const info = await varInfo(varId);
  if (ALLOWED.has(info.col) && !info.remote) return;
  const key = info.col + ' :: ' + info.name;
  if (!tally.has(key)) tally.set(key, { count: 0, examples: [] });
  const t = tally.get(key);
  t.count++;
  if (t.examples.length < MAX_EXAMPLES) t.examples.push({ id: node.id, name: node.name, prop, where: variantOf(node) });
}

async function checkPaints(node, paints, prop) {
  if (!Array.isArray(paints)) return;
  for (const p of paints) {
    const id = p && p.boundVariables && p.boundVariables.color && p.boundVariables.color.id;
    if (id) await record(node, prop, id);
  }
}

async function inspect(node) {
  walked++;
  if ('fills' in node) {
    if (node.fills === figma.mixed && node.type === 'TEXT') {
      for (const seg of node.getStyledTextSegments(['fills'])) await checkPaints(node, seg.fills, 'text-segment');
    } else await checkPaints(node, node.fills, 'fill');
  }
  if ('strokes' in node) await checkPaints(node, node.strokes, 'stroke');
  if ('effects' in node && Array.isArray(node.effects)) {
    for (const e of node.effects) {
      const id = e.boundVariables && e.boundVariables.color && e.boundVariables.color.id;
      if (id) await record(node, 'effect', id);
    }
  }
  if (node.type === 'INSTANCE') {
    const mc = await node.getMainComponentAsync();
    if (mc && mc.remote && remoteInstances.length < MAX_EXAMPLES) remoteInstances.push({ id: node.id, name: node.name, main: mc.name });
  }
}

async function walk(node) {
  if ('visible' in node && node.visible === false) {
    try { node.visible = true; unhidden.push(node); } catch (e) { /* locked by component property; still walk */ }
  }
  await inspect(node);
  if ('children' in node) for (const c of node.children) await walk(c);
}

try {
  const roots = ROOT_IDS.length ? await Promise.all(ROOT_IDS.map(id => figma.getNodeByIdAsync(id))) : page.children;
  for (const r of roots) if (r) await walk(r);
} finally {
  for (let i = unhidden.length - 1; i >= 0; i--) { try { unhidden[i].visible = false; } catch (e) {} }
}

const legacy = [...tally.entries()].sort((a, b) => b[1].count - a[1].count).map(([k, v]) => ({ var: k, count: v.count, examples: v.examples }));
return {
  page: page.name,
  walked,
  unhiddenAndRestored: unhidden.length,
  legacyTotal: legacy.reduce((s, x) => s + x.count, 0),
  legacy,
  remoteInstances,
};
