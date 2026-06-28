import React from 'react';
import { Shield, Sparkles, Binary, RefreshCw } from 'lucide-react';

export default function TreapRulesSummary() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-5">
      <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
        <Sparkles className="w-5 h-5 text-indigo-500" />
        <h2 className="font-display font-bold text-sm uppercase tracking-wider text-slate-800">
          Propriedades da Treap
        </h2>
      </div>

      <div className="space-y-4">
        <div className="flex gap-3">
          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 text-xs font-bold mt-0.5">
            1
          </div>
          <div className="space-y-1">
            <h3 className="text-xs font-bold text-slate-700 flex items-center gap-1">
              <Binary className="w-3.5 h-3.5 text-indigo-500" />
              Chaves em Ordem (BST)
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              O valor principal (chave) do nó obedece estritamente à Árvore Binária de Busca. Valores menores ficam à esquerda; valores maiores à direita.
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 text-xs font-bold mt-0.5">
            2
          </div>
          <div className="space-y-1">
            <h3 className="text-xs font-bold text-slate-700 flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-indigo-500" />
              Prioridades em Heap (Max-Heap)
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Cada nó possui uma **prioridade <span className="font-mono bg-slate-50 border border-slate-100 px-1 py-0.5 rounded text-indigo-600 font-bold">p</span>** gerada aleatoriamente. Nenhum filho pode ter prioridade maior que a do seu pai.
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 text-xs font-bold mt-0.5">
            3
          </div>
          <div className="space-y-1">
            <h3 className="text-xs font-bold text-slate-700 flex items-center gap-1">
              <RefreshCw className="w-3.5 h-3.5 text-indigo-500" />
              Balanceamento via Rotações
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Ao inserir, se um nó violar a regra de Heap por ter prioridade superior à do pai, usamos **Rotações Simples** (Esquerda/Direita) para subi-lo, preservando a ordem das chaves BST.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-indigo-50/50 border border-indigo-100/60 rounded-xl p-3.5 mt-2">
        <h4 className="text-xs font-bold text-indigo-800 mb-1">💡 Curiosidade de Engenharia</h4>
        <p className="text-[11px] text-indigo-600 leading-relaxed">
          Como as prioridades são geradas aleatoriamente no momento da inserção, a Treap se comporta estatisticamente como se os valores fossem inseridos em ordem perfeitamente aleatória. Isso garante, com altíssima probabilidade, uma altura balanceada de <strong className="font-bold">O(log n)</strong> sem a necessidade de rebalanceamento complexo!
        </p>
      </div>
    </div>
  );
}
