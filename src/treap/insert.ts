import { TreapNode } from './node';
import { TreapStepPhase, TreapStep } from './types';
import { cloneTreap } from './utils';

export function insertTreapAndRecordSteps(
  root: TreapNode | null,
  newValue: number,
  customPriority?: number
): TreapStep[] {
  const steps: TreapStep[] = [];
  const priority = customPriority !== undefined ? customPriority : Math.floor(Math.random() * 99) + 1;
  
  let tempRoot = cloneTreap(root);
  let newNode = new TreapNode(newValue, priority);
  let parentNode: TreapNode | null = null;
  let curr = tempRoot;

  while (curr !== null) {
    parentNode = curr;
    if (newValue < curr.value) {
      curr = curr.left;
    } else if (newValue > curr.value) {
      curr = curr.right;
    } else {
      steps.push({
        treeSnapshot: cloneTreap(tempRoot),
        description: `O valor ${newValue} já existe na Treap! Nenhuma alteração foi realizada.`,
        phase: 'COMPLETED',
        highlightIds: {},
        activeNodeId: null
      });
      return steps;
    }
  }

  newNode.parent = parentNode;

  if (parentNode === null) {
    tempRoot = newNode;
    steps.push({
      treeSnapshot: cloneTreap(tempRoot),
      description: `Treap vazia. Inserido o novo nó chave = ${newValue} (Prioridade = ${priority}) diretamente na raiz.`,
      phase: 'BST_INSERT',
      highlightIds: { [newNode.id]: 'inserted' },
      activeNodeId: newNode.id
    });
  } else {
    if (newValue < parentNode.value) {
      parentNode.left = newNode;
    } else {
      parentNode.right = newNode;
    }
    steps.push({
      treeSnapshot: cloneTreap(tempRoot),
      description: `Inserção BST padrão: Chave ${newValue} (Prioridade = ${priority}) inserida sob o pai ${parentNode.value} (Prioridade = ${parentNode.priority}).`,
      phase: 'BST_INSERT',
      highlightIds: { [newNode.id]: 'inserted', [parentNode.id]: 'parent' },
      activeNodeId: newNode.id
    });
  }

  function findNode(node: TreapNode | null, val: number): TreapNode | null {
    if (!node) return null;
    if (node.value === val) return node;
    if (val < node.value) return findNode(node.left, val);
    return findNode(node.right, val);
  }

  let z = findNode(tempRoot, newValue);
  if (!z) return steps;

  const recordState = (description: string, phase: TreapStepPhase, actionId: string, parentId: string | null) => {
    const highlights: { [id: string]: 'inserted' | 'parent' } = { [actionId]: 'inserted' };
    if (parentId) highlights[parentId] = 'parent';
    
    steps.push({
      treeSnapshot: cloneTreap(tempRoot),
      description,
      phase,
      highlightIds: highlights,
      activeNodeId: actionId
    });
  };

  while (z.parent !== null && z.priority > z.parent.priority) {
    const p = z.parent;
    const gp = p.parent;

    recordState(
      `Violação de Max-Heap detectada! A prioridade do nó inserido (${z.priority}) é maior que do pai (${p.priority}). Precisamos rotacionar.`,
      'HEAP_VIOLATION_CHECK',
      z.id,
      p.id
    );

    if (z === p.left) {
      const t3 = z.right;
      p.left = t3;
      if (t3 !== null) t3.parent = p;
      
      z.parent = gp;
      if (gp === null) {
        tempRoot = z;
      } else if (p === gp.left) {
        gp.left = z;
      } else {
        gp.right = z;
      }
      
      z.right = p;
      p.parent = z;

      recordState(
        `Nó ${z.value} é filho esquerdo do pai ${p.value}. Realizamos uma ROTAÇÃO À DIREITA em ${p.value} para subir o nó ${z.value} na árvore.`,
        'ROTATION_RIGHT',
        z.id,
        p.id
      );
    } else {
      const t2 = z.left;
      p.right = t2;
      if (t2 !== null) t2.parent = p;
      
      z.parent = gp;
      if (gp === null) {
        tempRoot = z;
      } else if (p === gp.left) {
        gp.left = z;
      } else {
        gp.right = z;
      }
      
      z.left = p;
      p.parent = z;

      recordState(
        `Nó ${z.value} é filho direito do pai ${p.value}. Realizamos uma ROTAÇÃO À ESQUERDA em ${p.value} para subir o nó ${z.value} na árvore.`,
        'ROTATION_LEFT',
        z.id,
        p.id
      );
    }
  }

  steps.push({
    treeSnapshot: cloneTreap(tempRoot),
    description: `Propriedades da Treap estabelecidas! Chaves em ordem de busca (BST) e prioridades obedecendo à propriedade Max-Heap.`,
    phase: 'COMPLETED',
    highlightIds: {},
    activeNodeId: null
  });

  return steps;
}
