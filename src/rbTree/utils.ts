import { RBNode } from './node';

export function cloneTree(root: RBNode | null): RBNode | null {
  if (!root) return null;

  const nodeMap = new Map<string, RBNode>();

  function cloneNodes(node: RBNode): RBNode {
    const copy = new RBNode(node.value, node.color);
    copy.id = node.id;
    nodeMap.set(node.id, copy);
    if (node.left) copy.left = cloneNodes(node.left);
    if (node.right) copy.right = cloneNodes(node.right);
    return copy;
  }

  const newRoot = cloneNodes(root);

  function linkParents(node: RBNode, parent: RBNode | null) {
    node.parent = parent;
    if (node.left) linkParents(node.left, node);
    if (node.right) linkParents(node.right, node);
  }

  linkParents(newRoot, null);
  return newRoot;
}
