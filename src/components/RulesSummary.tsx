import React from 'react';
import { HelpCircle, Shield, CircleDot, Info } from 'lucide-react';

export default function RulesSummary() {
  const rules = [
    {
      id: 1,
      title: '1. Propriedade da Cor',
      desc: 'Cada nó da árvore é obrigatoriamente Vermelho ou Preto.',
      badge: 'Vermelho / Preto'
    },
    {
      id: 2,
      title: '2. Propriedade da Raiz',
      desc: 'A raiz da árvore deve ser sempre Preta.',
      badge: 'Sempre Preta'
    },
    {
      id: 3,
      title: '3. Propriedade das Folhas (NIL)',
      desc: 'Todas as folhas nulas (NIL) são consideradas Pretas.',
      badge: 'Preto por Padrão'
    },
    {
      id: 4,
      title: '4. Propriedade do Vermelho',
      desc: 'Se um nó é Vermelho, seus dois filhos devem ser Pretos. Portanto, não existem nós vermelhos consecutivos.',
      badge: 'Sem Conflito Vermelho'
    },
    {
      id: 5,
      title: '5. Altura Preta (Black-Height)',
      desc: 'Para cada nó, todos os caminhos descendentes dele até as folhas NIL devem conter a mesma quantidade de nós Pretos.',
      badge: 'Caminhos Equilibrados'
    }
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-6">
      <div>
        <h3 className="font-display font-bold text-slate-900 text-sm flex items-center gap-2 mb-1">
          <Shield className="w-4 h-4 text-rose-500" />
          Regras da Árvore Rubro-Negra
        </h3>
        <p className="text-[11px] text-slate-500 leading-relaxed">
          Propriedades fundamentais que forçam o balanceamento perfeito da árvore.
        </p>
      </div>

      <div className="space-y-3">
        {rules.map((rule) => (
          <div
            key={rule.id}
            className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-xs hover:border-slate-200 transition-colors"
          >
            <div className="flex justify-between items-start mb-1 gap-2">
              <span className="font-semibold text-slate-800">{rule.title}</span>
              <span className="px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 text-[9px] font-mono whitespace-nowrap">
                {rule.badge}
              </span>
            </div>
            <p className="text-slate-500 leading-relaxed text-[11px]">{rule.desc}</p>
          </div>
        ))}
      </div>

      <div className="p-3 bg-rose-50/50 border border-rose-100 rounded-lg text-[11px] text-slate-600 leading-relaxed space-y-1">
        <div className="flex items-start gap-1">
          <Info className="w-3.5 h-3.5 text-rose-500 mt-0.5 shrink-0" />
          <span>
            <strong>O Balanceamento:</strong> Caso ocorra inserção de nós violando as regras acima, o algoritmo realiza <strong>recolorações</strong> e <strong>rotações simples ou duplas</strong> para realinhar a estrutura automaticamente.
          </span>
        </div>
      </div>
    </div>
  );
}
