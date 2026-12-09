// EDGE-DS token impact scan. READ-ONLY. Run once per page in a use_figma call (pages in parallel);
// run with PAGE_ID = null once to get only the variable/alias part.
// Hidden-inclusive manual walk (findAll under-traverses); restores visibility in finally.

const TOKEN_NAMES = ['__Components/Chip/Selected/Icon__'];   // exact variable names
const PAGE_ID = null;                                          // e.g. '6588:47646', or null
const MAX_EXAMPLES = 12;

const vars = await figma.variables.getLocalVariablesAsync();
const byId = new Map(vars.map(v => [v.id, v]));
const targets = vars.filter(v => TOKEN_NAMES.includes(v.name));
if (!targets.length) return { error: 'No local variable matches', TOKEN_NAMES };

// Variables that alias a target, directly or through a chain.
const targetIds = new Set(targets.map(v => v.id));
const affected = new Set(targetIds);
let grew = true;
while (grew) {
  grew = false;
  for (const v of vars) {
    if (affected.has(v.id)) continue;
    for (const val of Object.values(v.valuesByMode)) {
      if (val && val.type === 'VARIABLE_ALIAS' && affected.has(val.id)) { affected.add(v.id); grew = true; break; }
    }
  }
}
const describe = async v => {
  const col = await figma.variables.getVariableCollectionByIdAsync(v.variableCollectionId);
  const modes = {};
  for (const m of col.modes) {
    const val = v.valuesByMode[m.modeId];
    modes[m.name] = val && val.type === 'VARIABLE_ALIAS' ? '→ ' + (byId.get(val.id) ? byId.get(val.id).name : val.id) : val;
  }
  return { name: v.name, collection: col.name, scopes: v.scopes, codeSyntax: v.codeSyntax, modes };
};
const tokenInfo = await Promise.all(targets.map(describe));
const aliasing = [...affected].filter(id => !targetIds.has(id)).map(id => byId.get(id).name);

if (!PAGE_ID) return { tokenInfo, aliasingVariables: aliasing };

// Node bindings on one page.
const page = await figma.getNodeByIdAsync(PAGE_ID);
await figma.setCurrentPageAsync(page);
const hits = { master: 0, docChrome: 0, instanceOverride: 0 };
const examples = [];
const unhidden = [];

function kind(node) {
  let n = node, insideInstance = false;
  while (n && n.type !== 'PAGE') {
    if (n.type === 'INSTANCE' && n !== node) insideInstance = true;
    if (n.type === 'COMPONENT' || n.type === 'COMPONENT_SET') return insideInstance ? 'instanceOverride' : 'master';
    n = n.parent;
  }
  return insideInstance ? 'instanceOverride' : 'docChrome';
}
function boundIds(node) {
  const ids = [];
  const take = paints => Array.isArray(paints) && paints.forEach(p => p && p.boundVariables && p.boundVariables.color && ids.push(p.boundVariables.color.id));
  if ('fills' in node) {
    if (node.fills === figma.mixed && node.type === 'TEXT') node.getStyledTextSegments(['fills']).forEach(s => take(s.fills));
    else take(node.fills);
  }
  if ('strokes' in node) take(node.strokes);
  if ('effects' in node && Array.isArray(node.effects)) node.effects.forEach(e => e.boundVariables && e.boundVariables.color && ids.push(e.boundVariables.color.id));
  if (node.boundVariables) for (const [k, b] of Object.entries(node.boundVariables)) {
    if (k === 'fills' || k === 'strokes' || k === 'effects') continue;
    (Array.isArray(b) ? b : [b]).forEach(x => x && x.id && ids.push(x.id));
  }
  return ids;
}
function walk(node) {
  if ('visible' in node && node.visible === false) { try { node.visible = true; unhidden.push(node); } catch (e) {} }
  for (const id of boundIds(node)) if (affected.has(id)) {
    const k = kind(node); hits[k]++;
    if (examples.length < MAX_EXAMPLES) examples.push({ id: node.id, name: node.name, kind: k, via: byId.get(id) ? byId.get(id).name : id });
  }
  if ('children' in node) for (const c of node.children) walk(c);
}
try { for (const c of page.children) walk(c); }
finally { for (let i = unhidden.length - 1; i >= 0; i--) { try { unhidden[i].visible = false; } catch (e) {} } }

return { page: page.name, tokenInfo, aliasingVariables: aliasing, hits, examples };
