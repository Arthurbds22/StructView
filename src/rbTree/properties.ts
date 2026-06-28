import { RBNode } from './node';
import { RBRulesCheck } from './types';

export function checkRBTProperties(root: RBNode | null): RBRulesCheck {
  const result: RBRulesCheck = {
    rootIsBlack: true,
    noConsecutiveRed: true,
    consecutiveRedViolators: [],
    sameBlackHeight: true,
    blackHeightValues: {},
    pathsAreEqual: true,
    allValid: true
  };

  if (!root) {
    return result;
  }

  if (root.color !== 'BLACK') {
    result.rootIsBlack = false;
  }

  const violatorsSet = new Set<number>();
  function checkRedChildren(node: RBNode | null) {
    if (!node) return;
    if (node.color === 'RED') {
      if (node.left && node.left.color === 'RED') {
        result.noConsecutiveRed = false;
        violatorsSet.add(node.value);
        violatorsSet.add(node.left.value);
      }
      if (node.right && node.right.color === 'RED') {
        result.noConsecutiveRed = false;
        violatorsSet.add(node.value);
        violatorsSet.add(node.right.value);
      }
    }
    checkRedChildren(node.left);
    checkRedChildren(node.right);
  }
  checkRedChildren(root);
  result.consecutiveRedViolators = Array.from(violatorsSet);

  const paths: { values: number[]; blackCount: number }[] = [];

  function traversePaths(node: RBNode | null, currentPath: number[], currentBlackCount: number) {
    if (node === null) {
      paths.push({
        values: [...currentPath, -1],
        blackCount: currentBlackCount + 1
      });
      return;
    }

    const pathCopy = [...currentPath, node.value];
    const nextBlackCount = currentBlackCount + (node.color === 'BLACK' ? 1 : 0);

    traversePaths(node.left, pathCopy, nextBlackCount);
    traversePaths(node.right, pathCopy, nextBlackCount);
  }

  traversePaths(root, [], 0);

  if (paths.length > 0) {
    const firstCount = paths[0].blackCount;
    let pathsMatch = true;

    paths.forEach((p, index) => {
      const label = `Caminho ${index + 1}: ${p.values.map(v => v === -1 ? 'NIL' : v).join(' → ')}`;
      result.blackHeightValues[label] = {
        nodeValues: p.values,
        blackCount: p.blackCount
      };
      if (p.blackCount !== firstCount) {
        pathsMatch = false;
      }
    });

    result.sameBlackHeight = pathsMatch;
    result.pathsAreEqual = pathsMatch;
  }

  result.allValid = result.rootIsBlack && result.noConsecutiveRed && result.sameBlackHeight;

  return result;
}
