import { TreapNode } from './node';

export function cloneTreap(root: TreapNode | null): TreapNode | null {
  if (!root) return null;

  const nodeMap = new Map<string, TreapNode>();

  function cloneNodes(node: TreapNode): TreapNode {
    const copy = new TreapNode(node.value, node.priority);
    copy.id = node.id;
    nodeMap.set(node.id, copy);
    if (node.left) copy.left = cloneNodes(node.left);
    if (node.right) copy.right = cloneNodes(node.right);
    return copy;
  }

  const newRoot = cloneNodes(root);

  function linkParents(node: TreapNode, parent: TreapNode | null) {
    node.parent = parent;
    if (node.left) linkParents(node.left, node);
    if (node.right) linkParents(node.right, node);
  }

  linkParents(newRoot, null);
  return newRoot;
}
