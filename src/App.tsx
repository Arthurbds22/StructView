import React, { useState, useEffect } from 'react';
import { RBNode, insertAndRecordSteps, RBTreeStep } from './rbTree';
import { TreapNode, insertTreapAndRecordSteps, TreapStep } from './treap';
import TreeVisualizer from './components/TreeVisualizer';
import RulesSummary from './components/RulesSummary';
import TreapRulesSummary from './components/TreapRulesSummary';
import {
  Play,
  Pause,
  Plus,
  Trash2,
  Sparkles,
  ToggleLeft,
  ToggleRight,
  GitCommit,
  Info,
  Dna,
  Database,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'RBT' | 'TREAP'>('RBT');

  const [tree, setTree] = useState<RBNode | null>(null);
  const [steps, setSteps] = useState<RBTreeStep[]>([]);
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [inputValue, setInputValue] = useState<string>('');
  const [showNil, setShowNil] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [autoplay, setAutoplay] = useState<boolean>(false);

  const [treap, setTreap] = useState<TreapNode | null>(null);
  const [treapSteps, setTreapSteps] = useState<TreapStep[]>([]);
  const [treapStepIndex, setTreapStepIndex] = useState<number>(0);
  const [treapInputValue, setTreapInputValue] = useState<string>('');
  const [treapErrorMessage, setTreapErrorMessage] = useState<string | null>(null);
  const [treapAutoplay, setTreapAutoplay] = useState<boolean>(false);

  const sampleSequences = {
    simpleRotate: [10, 20, 30],
    doubleRotate: [30, 10, 20],
    balancedTree: [15, 8, 25, 4, 11, 20, 30]
  };

  function searchNode(node: RBNode | null, value: number): boolean {
    if (!node) return false;
    if (node.value === value) return true;
    if (value < node.value) return searchNode(node.left, value);
    return searchNode(node.right, value);
  }

  const handleInsert = (valueToInsert?: number) => {
    let targetValue = valueToInsert;
    
    if (targetValue === undefined) {
      const num = parseInt(inputValue, 10);
      if (isNaN(num)) {
        setErrorMessage('Por favor, insira um número inteiro válido.');
        return;
      }
      targetValue = num;
    }

    setErrorMessage(null);

    if (searchNode(tree, targetValue)) {
      setErrorMessage(`O número ${targetValue} já existe na árvore!`);
      return;
    }

    const results = insertAndRecordSteps(tree, targetValue);
    
    if (results.length > 0) {
      setSteps(results);
      setStepIndex(0);
      setInputValue('');
      setAutoplay(true);
      
      const finalState = results[results.length - 1].treeSnapshot;
      setTree(finalState);
    }
  };

  const handleInsertRandom = () => {
    setErrorMessage(null);
    let attempts = 0;
    let randomVal = 0;
    
    do {
      randomVal = Math.floor(Math.random() * 98) + 1;
      attempts++;
    } while (searchNode(tree, randomVal) && attempts < 100);

    if (attempts >= 100) {
      setErrorMessage('Não foi possível gerar um valor único aleatório.');
      return;
    }

    handleInsert(randomVal);
  };

  useEffect(() => {
    let timer: any = null;
    if (autoplay && steps.length > 0) {
      if (stepIndex < steps.length - 1) {
        timer = setTimeout(() => {
          setStepIndex(prev => prev + 1);
        }, 1100);
      } else {
        setAutoplay(false);
      }
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [autoplay, stepIndex, steps.length]);

  const handleClear = () => {
    setTree(null);
    setSteps([]);
    setStepIndex(0);
    setAutoplay(false);
    setErrorMessage(null);
    setInputValue('');
  };

  const handleLoadSequence = (seq: number[]) => {
    handleClear();
    
    let currentRoot: RBNode | null = null;
    for (const val of seq) {
      const results = insertAndRecordSteps(currentRoot, val);
      if (results.length > 0) {
        currentRoot = results[results.length - 1].treeSnapshot;
      }
    }

    if (seq.length > 0) {
      const lastVal = seq[seq.length - 1];
      let rootWithoutLast: RBNode | null = null;
      for (let i = 0; i < seq.length - 1; i++) {
        const results = insertAndRecordSteps(rootWithoutLast, seq[i]);
        if (results.length > 0) {
          rootWithoutLast = results[results.length - 1].treeSnapshot;
        }
      }

      const finalSteps = insertAndRecordSteps(rootWithoutLast, lastVal);
      setSteps(finalSteps);
      setStepIndex(0);
      setTree(currentRoot);
    }
  };

  function searchTreapNode(node: TreapNode | null, value: number): boolean {
    if (!node) return false;
    if (node.value === value) return true;
    if (value < node.value) return searchTreapNode(node.left, value);
    return searchTreapNode(node.right, value);
  }

  const handleTreapInsert = (valueToInsert?: number, priorityToInsert?: number) => {
    let targetValue = valueToInsert;
    if (targetValue === undefined) {
      const num = parseInt(treapInputValue, 10);
      if (isNaN(num)) {
        setTreapErrorMessage('Por favor, insira um número inteiro válido.');
        return;
      }
      targetValue = num;
    }

    setTreapErrorMessage(null);

    if (searchTreapNode(treap, targetValue)) {
      setTreapErrorMessage(`O número ${targetValue} já existe na Treap!`);
      return;
    }

    const results = insertTreapAndRecordSteps(treap, targetValue, priorityToInsert);
    if (results.length > 0) {
      setTreapSteps(results);
      setTreapStepIndex(0);
      setTreapInputValue('');
      setTreapAutoplay(true);
      
      const finalState = results[results.length - 1].treeSnapshot;
      setTreap(finalState);
    }
  };

  const handleTreapInsertRandom = () => {
    setTreapErrorMessage(null);
    let attempts = 0;
    let randomVal = 0;
    
    do {
      randomVal = Math.floor(Math.random() * 98) + 1;
      attempts++;
    } while (searchTreapNode(treap, randomVal) && attempts < 100);

    if (attempts >= 100) {
      setTreapErrorMessage('Não foi possível gerar um valor único aleatório.');
      return;
    }

    handleTreapInsert(randomVal);
  };

  useEffect(() => {
    let timer: any = null;
    if (treapAutoplay && treapSteps.length > 0) {
      if (treapStepIndex < treapSteps.length - 1) {
        timer = setTimeout(() => {
          setTreapStepIndex(prev => prev + 1);
        }, 1100);
      } else {
        setTreapAutoplay(false);
      }
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [treapAutoplay, treapStepIndex, treapSteps.length]);

  const handleTreapClear = () => {
    setTreap(null);
    setTreapSteps([]);
    setTreapStepIndex(0);
    setTreapAutoplay(false);
    setTreapErrorMessage(null);
    setTreapInputValue('');
  };

  const handleLoadTreapPreset = (forcedLeft: boolean) => {
    handleTreapClear();
    if (forcedLeft) {
      // Right child requires Left Rotation if priority is higher
      const step1 = insertTreapAndRecordSteps(null, 10, 20);
      const r1 = step1[step1.length - 1].treeSnapshot;
      const step2 = insertTreapAndRecordSteps(r1, 20, 80);
      setTreapSteps(step2);
      setTreapStepIndex(0);
      setTreapAutoplay(true);
      setTreap(step2[step2.length - 1].treeSnapshot);
    } else {
      // Left child requires Right Rotation if priority is higher
      const step1 = insertTreapAndRecordSteps(null, 30, 20);
      const r1 = step1[step1.length - 1].treeSnapshot;
      const step2 = insertTreapAndRecordSteps(r1, 15, 85);
      setTreapSteps(step2);
      setTreapStepIndex(0);
      setTreapAutoplay(true);
      setTreap(step2[step2.length - 1].treeSnapshot);
    }
  };

  const isTreap = activeTab === 'TREAP';
  const activeTreeSnapshot = isTreap
    ? (treapSteps.length > 0 ? treapSteps[treapStepIndex].treeSnapshot : treap)
    : (steps.length > 0 ? steps[stepIndex].treeSnapshot : tree);

  const currentStep = isTreap
    ? (treapSteps.length > 0 ? treapSteps[treapStepIndex] : null)
    : (steps.length > 0 ? steps[stepIndex] : null);

  const isBalancing = isTreap
    ? (treapSteps.length > 0 && treapStepIndex < treapSteps.length - 1)
    : (steps.length > 0 && stepIndex < steps.length - 1);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans flex flex-col">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-md transition-all duration-500 ${
              activeTab === 'TREAP' ? 'bg-indigo-500 shadow-indigo-200 animate-none' : 'bg-rose-500 shadow-rose-200'
            }`}>
              {activeTab === 'TREAP' ? <Database className="w-5 h-5" /> : <Dna className="w-5 h-5 animate-pulse" />}
            </div>
            <div>
              <h1 className="font-display font-bold text-lg tracking-tight text-slate-900">
                Simulador de Estruturas Auto-Balanceáveis
              </h1>
              <p className="text-xs text-slate-500">
                Visualize as operações e rebalanceamentos passo a passo com total precisão
              </p>
            </div>
          </div>

          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 self-start md:self-auto">
            <button
              onClick={() => setActiveTab('RBT')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'RBT'
                  ? 'bg-white text-rose-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Dna className="w-3.5 h-3.5" />
              <span>Árvore Rubro-Negra</span>
            </button>
            <button
              onClick={() => setActiveTab('TREAP')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'TREAP'
                  ? 'bg-white text-indigo-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>Treap (Heap + BST)</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 sm:px-6 lg:px-8 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          <div className="lg:col-span-8 space-y-6">
            
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                
                {activeTab === 'RBT' ? (
                  <>
                    <div className="flex-1 space-y-1.5">
                      <label id="num-input-label" htmlFor="num-input" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Adicionar um Número à Árvore Rubro-Negra
                      </label>
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <input
                            id="num-input"
                            type="number"
                            placeholder={isBalancing ? "Aguarde balanceamento..." : "Digite um número"}
                            value={inputValue}
                            disabled={isBalancing}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && !isBalancing && handleInsert()}
                            className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:bg-white transition-all font-mono disabled:opacity-50 disabled:cursor-not-allowed"
                          />
                          {errorMessage && (
                            <p id="error-message" className="absolute left-1 -bottom-5 text-[10px] text-rose-500 font-medium whitespace-nowrap">
                              ⚠️ {errorMessage}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => handleInsert()}
                          disabled={isBalancing}
                          className="flex items-center gap-1 px-4 py-2 bg-rose-500 hover:bg-rose-600 active:scale-95 disabled:scale-100 text-white text-xs font-semibold rounded-xl transition-all shadow-md shadow-rose-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Inserir</span>
                        </button>
                        <button
                          onClick={handleInsertRandom}
                          disabled={isBalancing}
                          className="flex items-center gap-1 px-3 py-2 bg-slate-100 hover:bg-slate-200 border border-slate-200 active:scale-95 disabled:scale-100 text-slate-700 text-xs font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none"
                          title="Inserir valor aleatório único"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                          <span className="hidden sm:inline">Aleatório</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 items-end pt-3 md:pt-0">
                      <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
                        <span className="text-[11px] font-medium text-slate-600 pl-2 pr-1">Mostrar NIL:</span>
                        <button
                          onClick={() => setShowNil(!showNil)}
                          disabled={isBalancing}
                          className="p-1 rounded-lg text-slate-600 hover:bg-white active:scale-95 disabled:scale-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                          {showNil ? (
                            <ToggleRight className="w-6 h-6 text-rose-500" />
                          ) : (
                            <ToggleLeft className="w-6 h-6 text-slate-400" />
                          )}
                        </button>
                      </div>

                      <button
                        onClick={handleClear}
                        disabled={isBalancing}
                        className="flex items-center gap-1.5 px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold rounded-xl transition-all border border-rose-100 active:scale-95 disabled:scale-100 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Limpar</span>
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex-1 space-y-1.5">
                      <label id="treap-input-label" htmlFor="treap-input" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Adicionar um Número à Treap (Prioridade Aleatória p)
                      </label>
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <input
                            id="treap-input"
                            type="number"
                            placeholder={isBalancing ? "Aguarde balanceamento..." : "Digite uma chave/número"}
                            value={treapInputValue}
                            disabled={isBalancing}
                            onChange={(e) => setTreapInputValue(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && !isBalancing && handleTreapInsert()}
                            className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all font-mono disabled:opacity-50 disabled:cursor-not-allowed"
                          />
                          {treapErrorMessage && (
                            <p id="treap-error-message" className="absolute left-1 -bottom-5 text-[10px] text-rose-500 font-medium whitespace-nowrap">
                              ⚠️ {treapErrorMessage}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => handleTreapInsert()}
                          disabled={isBalancing}
                          className="flex items-center gap-1 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 active:scale-95 disabled:scale-100 text-white text-xs font-semibold rounded-xl transition-all shadow-md shadow-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Inserir Chave</span>
                        </button>
                        <button
                          onClick={handleTreapInsertRandom}
                          disabled={isBalancing}
                          className="flex items-center gap-1 px-3 py-2 bg-slate-100 hover:bg-slate-200 border border-slate-200 active:scale-95 disabled:scale-100 text-slate-700 text-xs font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none"
                          title="Inserir chave única aleatória"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                          <span className="hidden sm:inline">Aleatório</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 items-end pt-3 md:pt-0">
                      <button
                        onClick={handleTreapClear}
                        disabled={isBalancing}
                        className="flex items-center gap-1.5 px-3 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-xl transition-all border border-indigo-100 active:scale-95 disabled:scale-100 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Limpar</span>
                      </button>
                    </div>
                  </>
                )}

              </div>
            </div>

            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
                <div>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                    <GitCommit className={`w-4 h-4 ${activeTab === 'TREAP' ? 'text-indigo-500' : 'text-rose-500'}`} />
                    Estrutura da {activeTab === 'TREAP' ? 'Treap' : 'Árvore Rubro-Negra'}
                  </span>
                  {currentStep && (
                    <p className="text-xs text-slate-600 mt-1 transition-all duration-300 animate-none">
                      <strong className={activeTab === 'TREAP' ? 'text-indigo-600 font-bold' : 'text-rose-500 font-bold'}>
                        Etapa {(activeTab === 'TREAP' ? treapStepIndex : stepIndex) + 1} de {(activeTab === 'TREAP' ? treapSteps : steps).length}:{' '}
                      </strong>
                      {currentStep.description}
                    </p>
                  )}
                </div>
                
                {isBalancing && (
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1.5 self-start sm:self-auto animate-pulse ${
                    activeTab === 'TREAP' ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' : 'bg-amber-50 text-amber-700 border border-amber-100'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${activeTab === 'TREAP' ? 'bg-indigo-500' : 'bg-amber-500'}`} />
                    Rebalanceando...
                  </span>
                )}
              </div>

              {((isTreap ? treapSteps : steps).length > 1) && (
                <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                        isTreap ? 'bg-indigo-50 text-indigo-700' : 'bg-rose-50 text-rose-700'
                      }`}>
                        Navegação
                      </span>
                      <span className="text-xs text-slate-500 font-medium">
                        Etapa {(isTreap ? treapStepIndex : stepIndex) + 1} de {(isTreap ? treapSteps : steps).length}
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          if (isTreap) {
                            setTreapAutoplay(false);
                            setTreapStepIndex(0);
                          } else {
                            setAutoplay(false);
                            setStepIndex(0);
                          }
                        }}
                        disabled={isTreap ? treapStepIndex === 0 : stepIndex === 0}
                        className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed text-slate-600 transition-all active:scale-95"
                        title="Primeira Etapa"
                      >
                        <ChevronsLeft className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => {
                          if (isTreap) {
                            setTreapAutoplay(false);
                            setTreapStepIndex(prev => Math.max(0, prev - 1));
                          } else {
                            setAutoplay(false);
                            setStepIndex(prev => Math.max(0, prev - 1));
                          }
                        }}
                        disabled={isTreap ? treapStepIndex === 0 : stepIndex === 0}
                        className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed text-slate-600 transition-all active:scale-95"
                        title="Etapa Anterior"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => {
                          if (isTreap) {
                            setTreapAutoplay(!treapAutoplay);
                          } else {
                            setAutoplay(!autoplay);
                          }
                        }}
                        className={`p-1.5 rounded-lg border text-white transition-all active:scale-95 ${
                          isTreap
                            ? (treapAutoplay ? 'bg-indigo-600 border-indigo-600 hover:bg-indigo-700' : 'bg-indigo-500 border-indigo-500 hover:bg-indigo-600')
                            : (autoplay ? 'bg-rose-600 border-rose-600 hover:bg-rose-700' : 'bg-rose-500 border-rose-500 hover:bg-rose-600')
                        }`}
                        title={(isTreap ? treapAutoplay : autoplay) ? 'Pausar Simulação' : 'Iniciar Reprodução'}
                      >
                        {(isTreap ? treapAutoplay : autoplay) ? (
                          <Pause className="w-4 h-4" />
                        ) : (
                          <Play className="w-4 h-4" />
                        )}
                      </button>

                      <button
                        onClick={() => {
                          if (isTreap) {
                            setTreapAutoplay(false);
                            setTreapStepIndex(prev => Math.min(treapSteps.length - 1, prev + 1));
                          } else {
                            setAutoplay(false);
                            setStepIndex(prev => Math.min(steps.length - 1, prev + 1));
                          }
                        }}
                        disabled={isTreap ? treapStepIndex === treapSteps.length - 1 : stepIndex === steps.length - 1}
                        className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed text-slate-600 transition-all active:scale-95"
                        title="Próxima Etapa"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => {
                          if (isTreap) {
                            setTreapAutoplay(false);
                            setTreapStepIndex(treapSteps.length - 1);
                          } else {
                            setAutoplay(false);
                            setStepIndex(steps.length - 1);
                          }
                        }}
                        disabled={isTreap ? treapStepIndex === treapSteps.length - 1 : stepIndex === steps.length - 1}
                        className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed text-slate-600 transition-all active:scale-95"
                        title="Última Etapa (Resultado Final)"
                      >
                        <ChevronsRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono px-1">
                      <span>Inserção</span>
                      <span>Resultado Final</span>
                    </div>
                    <div className="flex items-center gap-1 h-2 px-1">
                      {(isTreap ? treapSteps : steps).map((s, idx) => {
                        const isActive = isTreap ? treapStepIndex === idx : stepIndex === idx;
                        const isVisited = isTreap ? idx <= treapStepIndex : idx <= stepIndex;
                        return (
                          <button
                            key={idx}
                            onClick={() => {
                              if (isTreap) {
                                setTreapAutoplay(false);
                                setTreapStepIndex(idx);
                              } else {
                                setAutoplay(false);
                                setStepIndex(idx);
                              }
                            }}
                            className={`flex-1 h-2 rounded-full transition-all duration-300 relative group cursor-pointer ${
                              isActive
                                ? (isTreap ? 'bg-indigo-500 ring-2 ring-indigo-200 scale-y-125' : 'bg-rose-500 ring-2 ring-rose-200 scale-y-125')
                                : isVisited
                                  ? (isTreap ? 'bg-indigo-300 hover:bg-indigo-400' : 'bg-rose-300 hover:bg-rose-400')
                                  : 'bg-slate-100 hover:bg-slate-200'
                            }`}
                            title={`Ir para etapa ${idx + 1}`}
                          >
                            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
                              Etapa {idx + 1}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              <TreeVisualizer
                root={activeTreeSnapshot}
                highlightIds={currentStep ? currentStep.highlightIds : {}}
                activeNodeId={currentStep ? currentStep.activeNodeId : null}
                showNil={activeTab === 'TREAP' ? false : showNil}
                type={activeTab}
              />
            </div>

          </div>

          <div className="lg:col-span-4 space-y-6">
            {activeTab === 'RBT' ? <RulesSummary /> : <TreapRulesSummary />}
          </div>

        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 mt-auto py-6">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-2">
          <p className="text-xs text-slate-400">
            Simulador Didático de Estruturas de Dados Autocompensantes — Desenvolvido por{' '}
            <a
              href="https://github.com/arthurbds22"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-500 hover:text-indigo-600 font-semibold hover:underline inline-flex items-center gap-1 transition-all"
            >
              Arthur Cesar
            </a>
          </p>
          <div className="flex justify-center gap-4 text-[10px] text-slate-400 font-mono">
            <span>Complexidade Busca: O(log n)</span>
            <span>•</span>
            <span>Complexidade Inserção: O(log n)</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
//asdasd

