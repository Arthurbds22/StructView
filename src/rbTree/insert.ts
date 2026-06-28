import { RBNode } from './node';
import { StepPhase, RBTreeStep } from './types';
import { cloneTree } from './utils';

export function insertAndRecordSteps(root: RBNode | null, newValue: number): RBTreeStep[] {
  const steps: RBTreeStep[] = [];
  let tempRoot = cloneTree(root);
  let newNode = new RBNode(newValue, 'RED');
  let parentNode: RBNode | null = null;
  let curr = tempRoot;

  while (curr !== null) {
    parentNode = curr;
    if (newValue < curr.value) {
      curr = curr.left;
    } else if (newValue > curr.value) {
      curr = curr.right;
    } else {
      steps.push({
        treeSnapshot: cloneTree(tempRoot),
        description: `O valor ${newValue} já existe na árvore. Nenhuma alteração foi feita.`,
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
      treeSnapshot: cloneTree(tempRoot),
      description: `Árvore vazia. Inserindo o valor ${newValue} como novo nó VERMELHO na raiz.`,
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
      treeSnapshot: cloneTree(tempRoot),
      description: `Efetuada inserção padrão de árvore de busca (BST). O valor ${newValue} é inserido como filho de ${parentNode.value} na cor VERMELHA.`,
      phase: 'BST_INSERT',
      highlightIds: { [newNode.id]: 'inserted', [parentNode.id]: 'parent' },
      activeNodeId: newNode.id
    });
  }

  let z = newNode;

  const record = (description: string, phase: StepPhase, focus: RBNode, hIds: { [id: string]: any }) => {
    steps.push({
      treeSnapshot: cloneTree(tempRoot),
      description,
      phase,
      highlightIds: hIds,
      activeNodeId: focus.id
    });
  };

  while (z !== tempRoot && z.parent !== null && z.parent.color === 'RED') {
    const p = z.parent;
    const g = p.parent;
    if (!g) break;

    record(
      `Conflito vermelho-vermelho detectado! O nó inserido ou atual (${z.value}) é VERMELHO e seu pai (${p.value}) também é VERMELHO. Vamos verificar o tio para escolher a correção adequada.`,
      'VIOLATION_CHECK',
      z,
      {
        [z.id]: 'inserted',
        [p.id]: 'parent',
        [g.id]: 'grandparent'
      }
    );

    if (p === g.left) {
      const u = g.right;

      if (u !== null && u.color === 'RED') {
        p.color = 'BLACK';
        u.color = 'BLACK';
        g.color = 'RED';

        record(
          `Caso 1 (Tio Vermelho): O tio (${u.value}) é VERMELHO. Recolorimos o pai (${p.value}) e o tio (${u.value}) para PRETO, e o avô (${g.value}) para VERMELHO para restabelecer a propriedade.`,
          'RECOLOR',
          z,
          {
            [z.id]: 'inserted',
            [p.id]: 'parent',
            [u.id]: 'uncle',
            [g.id]: 'grandparent'
          }
        );

        z = g;
      } else {
        if (z === p.right) {
          z = p;
          const originalZVal = z.value;
          const originalRightVal = z.right?.value || 0;
          const y = z.right!;
          
          z.right = y.left;
          if (y.left !== null) y.left.parent = z;
          y.parent = z.parent;
          if (z.parent === null) {
            tempRoot = y;
          } else if (z === z.parent.left) {
            z.parent.left = y;
          } else {
            z.parent.right = y;
          }
          y.left = z;
          z.parent = y;

          record(
            `Caso 2 (Tio Preto/NIL - Zig-Zag): O tio é PRETO (ou nulo) e o nó atual (${originalRightVal}) é um filho direito. Realizamos uma rotação à ESQUERDA no pai (${originalZVal}) para alinhar os nós em linha reta.`,
            'ROTATION_LEFT',
            z,
            {
              [z.id]: 'parent',
              [y.id]: 'inserted',
              [g.id]: 'grandparent'
            }
          );
        }

        const parentOfZ = z.parent!;
        const gpOfZ = parentOfZ.parent!;
        
        parentOfZ.color = 'BLACK';
        gpOfZ.color = 'RED';

        record(
          `Caso 3 (Tio Preto/NIL - Alinhado): Recolorimos o pai (${parentOfZ.value}) para PRETO e o avô (${gpOfZ.value}) para VERMELHO, preparando para a rotação de balanceamento.`,
          'RECOLOR',
          z,
          {
            [z.id]: 'inserted',
            [parentOfZ.id]: 'parent',
            [gpOfZ.id]: 'grandparent'
          }
        );

        const originalParentVal = parentOfZ.value;
        const originalGpVal = gpOfZ.value;
        const x = gpOfZ.left!;
        
        gpOfZ.left = x.right;
        if (x.right !== null) x.right.parent = gpOfZ;
        x.parent = gpOfZ.parent;
        if (gpOfZ.parent === null) {
          tempRoot = x;
        } else if (gpOfZ === gpOfZ.parent.left) {
          gpOfZ.parent.left = x;
        } else {
          gpOfZ.parent.right = x;
        }
        x.right = gpOfZ;
        gpOfZ.parent = x;

        record(
          `Caso 3 Rotação: Realizamos uma rotação à DIREITA no avô (${originalGpVal}) para equilibrar as duas subárvores. Agora, o pai (${originalParentVal}) assume o topo deste grupo e ele é preto.`,
          'ROTATION_RIGHT',
          z,
          {
            [z.id]: 'inserted',
            [x.id]: 'parent',
            [gpOfZ.id]: 'grandparent'
          }
        );
      }
    } else {
      const u = g.left;

      if (u !== null && u.color === 'RED') {
        p.color = 'BLACK';
        u.color = 'BLACK';
        g.color = 'RED';

        record(
          `Caso 1 Simétrico (Tio Vermelho): O tio (${u.value}) é VERMELHO. Recolorimos o pai (${p.value}) e o tio (${u.value}) para PRETO, e o avô (${g.value}) para VERMELHO para restabelecer a propriedade.`,
          'RECOLOR',
          z,
          {
            [z.id]: 'inserted',
            [p.id]: 'parent',
            [u.id]: 'uncle',
            [g.id]: 'grandparent'
          }
        );

        z = g;
      } else {
        if (z === p.left) {
          z = p;
          const originalZVal = z.value;
          const originalLeftVal = z.left?.value || 0;
          const x = z.left!;
          
          z.left = x.right;
          if (x.right !== null) x.right.parent = z;
          x.parent = z.parent;
          if (z.parent === null) {
            tempRoot = x;
          } else if (z === z.parent.left) {
            z.parent.left = x;
          } else {
            z.parent.right = x;
          }
          x.right = z;
          z.parent = x;

          record(
            `Caso 2 Simétrico (Tio Preto/NIL - Zig-Zag): O tio é PRETO (ou nulo) e o nó atual (${originalLeftVal}) é um filho esquerdo. Realizamos uma rotação à DIREITA no pai (${originalZVal}) para alinhá-los em linha reta.`,
            'ROTATION_RIGHT',
            z,
            {
              [z.id]: 'parent',
              [x.id]: 'inserted',
              [g.id]: 'grandparent'
            }
          );
        }

        const parentOfZ = z.parent!;
        const gpOfZ = parentOfZ.parent!;

        parentOfZ.color = 'BLACK';
        gpOfZ.color = 'RED';

        record(
          `Caso 3 Simétrico (Tio Preto/NIL - Alinhado): Recolorimos o pai (${parentOfZ.value}) para PRETO e o avô (${gpOfZ.value}) para VERMELHO, preparando para a rotação de balanceamento.`,
          'RECOLOR',
          z,
          {
            [z.id]: 'inserted',
            [parentOfZ.id]: 'parent',
            [gpOfZ.id]: 'grandparent'
          }
        );

        const originalParentVal = parentOfZ.value;
        const originalGpVal = gpOfZ.value;
        const y = gpOfZ.right!;

        gpOfZ.right = y.left;
        if (y.left !== null) y.left.parent = gpOfZ;
        y.parent = gpOfZ.parent;
        if (gpOfZ.parent === null) {
          tempRoot = y;
        } else if (gpOfZ === gpOfZ.parent.left) {
          gpOfZ.parent.left = y;
        } else {
          gpOfZ.parent.right = y;
        }
        y.left = gpOfZ;
        gpOfZ.parent = y;

        record(
          `Caso 3 Simétrico Rotação: Realizamos uma rotação à ESQUERDA no avô (${originalGpVal}) para equilibrar as subárvores. Agora, o pai (${originalParentVal}) assume o topo deste grupo e ele é preto.`,
          'ROTATION_LEFT',
          z,
          {
            [z.id]: 'inserted',
            [y.id]: 'parent',
            [gpOfZ.id]: 'grandparent'
          }
        );
      }
    }
  }

  if (tempRoot !== null && tempRoot.color === 'RED') {
    tempRoot.color = 'BLACK';
    record(
      `Regra da Raiz: A raiz (${tempRoot.value}) havia ficado VERMELHA. Por definição, a raiz de uma Árvore Rubro-Negra deve ser sempre PRETA, então nós a recolorimos.`,
      'ROOT_RECOLOR',
      tempRoot,
      { [tempRoot.id]: 'root_target' }
    );
  }

  steps.push({
    treeSnapshot: cloneTree(tempRoot),
    description: `Balanceamento concluído com sucesso! Todas as regras da Árvore Rubro-Negra estão válidas.`,
    phase: 'COMPLETED',
    highlightIds: {},
    activeNodeId: null
  });

  return steps;
}
