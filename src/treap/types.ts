import { TreapNode } from './node';

export type TreapStepPhase =
  | 'BST_INSERT'
  | 'HEAP_VIOLATION_CHECK'
  | 'ROTATION_LEFT'
  | 'ROTATION_RIGHT'
  | 'COMPLETED';

export interface TreapStep {
  treeSnapshot: TreapNode | null;
  description: string;
  phase: TreapStepPhase;
  highlightIds: { [id: string]: 'inserted' | 'parent' | 'normal' };
  activeNodeId: string | null;
}
