/**
 * Tree utilities for three-state checkboxes.
 * Data node: { id, label, children? }
 */

export const sampleData = [
  {
    id: 'fruits',
    label: 'Fruits',
    children: [
      { id: 'apple', label: 'Apple' },
      { id: 'banana', label: 'Banana' },
      { id: 'orange', label: 'Orange' },
    ]
  },
  {
    id: 'vegetables',
    label: 'Vegetables',
    children: [
      { id: 'carrot', label: 'Carrot' },
      { id: 'broccoli', label: 'Broccoli' },
      { id: 'spinach', label: 'Spinach' },
    ]
  }
];

/**
 * Given a set of checked ids, returns status for a node:
 * - 'checked' if all descendants are checked
 * - 'indeterminate' if some descendants are checked
 * - 'unchecked' if none are checked
 */
export function getNodeState(node, checkedSet){
  if (!node.children || node.children.length === 0){
    return checkedSet.has(node.id) ? 'checked' : 'unchecked';
  }
  let all = true, any = false;
  for (const child of node.children){
    const st = getNodeState(child, checkedSet);
    if (st !== 'checked') all = false;
    if (st !== 'unchecked') any = true;
  }
  if (all) return 'checked';
  if (any) return 'indeterminate';
  return 'unchecked';
}

/** Collect all ids in a subtree */
export function collectIds(node, out = []){
  out.push(node.id);
  if (node.children){
    for (const c of node.children) collectIds(c, out);
  }
  return out;
}

/** Toggle a node: if currently all checked → uncheck all; else check all */
export function toggleNode(node, checkedSet){
  const ids = collectIds(node, []);
  const allChecked = ids.every(id => checkedSet.has(id));
  if (allChecked){
    ids.forEach(id => checkedSet.delete(id));
  } else {
    ids.forEach(id => checkedSet.add(id));
  }
  return new Set(checkedSet);
}
