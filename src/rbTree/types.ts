import { RBNode, Color } from './node';

export type StepPhase =
  | 'BST_INSERT'
  | 'VIOLATION_CHECK'
  | 'RECOLOR'
  | 'ROTATION_LEFT'
  | 'ROTATION_RIGHT'
  | 'ROOT_RECOLOR'
  | 'COMPLETED';

export interface RBTreeStep {
  treeSnapshot: RBNode | null;
  description: string;
  phase: StepPhase;
  highlightIds: { [id: string]: 'inserted' | 'parent' | 'uncle' | 'grandparent' | 'root_target' | 'normal' };
  activeNodeId: string | null;
}

export interface RBRulesCheck {
  rootIsBlack: boolean;
  noConsecutiveRed: boolean;
  consecutiveRedViolators: number[];
  sameBlackHeight: boolean;
  blackHeightValues: { [path: string]: { nodeValues: number[]; blackCount: number } };
  pathsAreEqual: boolean;
  allValid: boolean;
}
