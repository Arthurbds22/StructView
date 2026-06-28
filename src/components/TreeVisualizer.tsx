import React, { useState } from 'react';
import { RBNode } from '../rbTree';
import { ZoomIn, ZoomOut, Maximize } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TreeVisualizerProps {
  root: any;
  highlightIds: { [id: string]: 'inserted' | 'parent' | 'uncle' | 'grandparent' | 'root_target' | 'normal' };
  activeNodeId: string | null;
  showNil: boolean;
  type: 'RBT' | 'TREAP';
}

interface RenderNode {
  id: string;
  value: number;
  color: 'RED' | 'BLACK';
  priority?: number;
  x: number;
  y: number;
  isNil: boolean;
  left: RenderNode | null;
  right: RenderNode | null;
  parentId: string | null;
}

export default function TreeVisualizer({
  root,
  highlightIds,
  activeNodeId,
  showNil,
  type
}: TreeVisualizerProps) {
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [panX, setPanX] = useState<number>(0);
  const [panY, setPanY] = useState<number>(0);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);

  const baseWidth = 840;
  const baseHeight = 440;
  const yGap = 70;

  function buildRenderTree(
    node: any,
    depth: number,
    leftBoundary: number,
    rightBoundary: number,
    parentId: string | null = null,
    side: 'l' | 'r' | 'root' = 'root'
  ): RenderNode | null {
    if (!node) {
      if (showNil && parentId !== null) {
        const mid = (leftBoundary + rightBoundary) / 2;
        const nilId = `nil-${parentId}-${side}`;
        return {
          id: nilId,
          value: 0,
          color: 'BLACK',
          x: mid,
          y: depth * yGap + 35,
          isNil: true,
          left: null,
          right: null,
          parentId
        };
      }
      return null;
    }

    const mid = (leftBoundary + rightBoundary) / 2;
    const current: RenderNode = {
      id: node.id,
      value: node.value,
      color: node.color || 'BLACK',
      priority: node.priority,
      x: mid,
      y: depth * yGap + 35,
      isNil: false,
      left: null,
      right: null,
      parentId
    };

    current.left = buildRenderTree(node.left, depth + 1, leftBoundary, mid, node.id, 'l');
    current.right = buildRenderTree(node.right, depth + 1, mid, rightBoundary, node.id, 'r');

    return current;
  }

  const nodeArray: RenderNode[] = [];
  const lineArray: { x1: number; y1: number; x2: number; y2: number; id: string; isNilLine: boolean }[] = [];

  const renderTree = buildRenderTree(root, 0, 40, baseWidth - 40, null, 'root');

  function traverseForArrays(node: RenderNode | null) {
    if (!node) return;
    nodeArray.push(node);

    if (node.left) {
      lineArray.push({
        x1: node.x,
        y1: node.y,
        x2: node.left.x,
        y2: node.left.y,
        id: `line-${node.id}-${node.left.id}`,
        isNilLine: node.left.isNil
      });
      traverseForArrays(node.left);
    }
    if (node.right) {
      lineArray.push({
        x1: node.x,
        y1: node.y,
        x2: node.right.x,
        y2: node.right.y,
        id: `line-${node.id}-${node.right.id}`,
        isNilLine: node.right.isNil
      });
      traverseForArrays(node.right);
    }
  }

  traverseForArrays(renderTree);

  const handleMouseDown = (e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
    if (e.button === 0) {
      setDragStart({ x: e.clientX - panX, y: e.clientY - panY });
    }
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
    if (dragStart) {
      setPanX(e.clientX - dragStart.x);
      setPanY(e.clientY - dragStart.y);
    }
  };

  const handleMouseUpOrLeave = () => {
    setDragStart(null);
  };

  const resetView = () => {
    setZoomLevel(1);
    setPanX(0);
    setPanY(0);
  };

  function getHighlightDetails(role: 'inserted' | 'parent' | 'uncle' | 'grandparent' | 'root_target' | 'normal' | undefined) {
    switch (role) {
      case 'inserted':
        return { stroke: '#EAB308', name: 'Nó Atual / Processado', strokeWidth: '5' };
      case 'parent':
        return { stroke: '#3B82F6', name: 'Pai (Parent)', strokeWidth: '4' };
      case 'uncle':
        return { stroke: '#D946EF', name: 'Tio (Uncle)', strokeWidth: '4' };
      case 'grandparent':
        return { stroke: '#10B981', name: 'Avô (Grandparent)', strokeWidth: '4' };
      case 'root_target':
        return { stroke: '#F97316', name: 'Alvo da Raiz', strokeWidth: '4' };
      default:
        return null;
    }
  }

  return (
    <div className="relative border border-slate-200 rounded-xl bg-slate-50 overflow-hidden shadow-inner flex flex-col h-[480px]">
      <div className="absolute top-4 right-4 flex gap-2 z-10">
        <button
          onClick={() => setZoomLevel(prev => Math.min(prev + 0.15, 2))}
          className="p-2 bg-white hover:bg-slate-100 rounded-lg shadow-sm border border-slate-200 text-slate-600 active:scale-95 transition-all"
          title="Aumentar Zoom"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={() => setZoomLevel(prev => Math.max(prev - 0.15, 0.5))}
          className="p-2 bg-white hover:bg-slate-100 rounded-lg shadow-sm border border-slate-200 text-slate-600 active:scale-95 transition-all"
          title="Diminuir Zoom"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={resetView}
          className="p-2 bg-white hover:bg-slate-100 rounded-lg shadow-sm border border-slate-200 text-slate-600 active:scale-95 transition-all"
          title="Redefinir Visualização"
        >
          <Maximize className="w-4 h-4" />
        </button>
      </div>

      {root === null ? (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-400">
          <div className="text-4xl mb-2 font-light">🌳</div>
          <p className="text-sm font-sans">A árvore está vazia atualmente.</p>
          <p className="text-xs text-slate-400 mt-1">Digite um valor acima e clique em "Inserir" para começar.</p>
        </div>
      ) : (
        <svg
          id="rb-tree-svg"
          className="flex-1 w-full h-full cursor-grab active:cursor-grabbing select-none"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
        >
          <g transform={`translate(${panX + (baseWidth * (1 - zoomLevel)) / 2}, ${panY + (baseHeight * (1 - zoomLevel)) / 2}) scale(${zoomLevel})`}>
            <g id="tree-edges">
              {lineArray.map(line => (
                <motion.line
                  key={line.id}
                  initial={{ x1: line.x1, y1: line.y1, x2: line.x2, y2: line.y2 }}
                  animate={{ x1: line.x1, y1: line.y1, x2: line.x2, y2: line.y2 }}
                  transition={{ type: 'spring', stiffness: 100, damping: 16 }}
                  stroke={line.isNilLine ? '#94A3B8' : '#475569'}
                  strokeWidth={line.isNilLine ? '1.5' : '2.5'}
                  strokeDasharray={line.isNilLine ? '4' : '0'}
                />
              ))}
            </g>

            <g id="tree-nodes">
              <AnimatePresence>
                {nodeArray.map(node => {
                  const isHighlighted = highlightIds[node.id];
                  const highlight = getHighlightDetails(isHighlighted);
                  const isActive = activeNodeId === node.id;

                  if (node.isNil) {
                    return (
                      <motion.g
                        key={node.id}
                        initial={{ x: node.x, y: node.y, opacity: 0, scale: 0.6 }}
                        animate={{ x: node.x, y: node.y, opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.6 }}
                        transition={{ type: 'spring', stiffness: 100, damping: 16 }}
                      >
                        <rect
                          x="-14"
                          y="-10"
                          width="28"
                          height="20"
                          rx="4"
                          fill="#1E293B"
                          stroke="#0D1117"
                          strokeWidth="1.5"
                        />
                        <text
                          dy=".35em"
                          textAnchor="middle"
                          fill="#94A3B8"
                          className="font-mono text-[9px] font-bold"
                          pointerEvents="none"
                        >
                          NIL
                        </text>
                      </motion.g>
                    );
                  }

                  if (type === 'TREAP') {
                    return (
                      <motion.g
                        key={node.id}
                        initial={{ x: node.x, y: node.y, opacity: 0, scale: 0.4 }}
                        animate={{ x: node.x, y: node.y, opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.4 }}
                        transition={{ type: 'spring', stiffness: 100, damping: 16 }}
                        className="cursor-help group"
                      >
                        {highlight && (
                          <circle
                            r="28"
                            fill="none"
                            stroke={highlight.stroke}
                            strokeWidth={highlight.strokeWidth}
                            className={isActive ? 'animate-ring-pulse' : ''}
                          />
                        )}

                        <circle
                          r="20"
                          fill="#6366F1"
                          stroke="#4338CA"
                          strokeWidth="2"
                          className="transition-all duration-200 hover:stroke-[4.5px] hover:stroke-indigo-400"
                        />

                        <text
                          dy="-3"
                          textAnchor="middle"
                          fill="#FFFFFF"
                          className="font-sans text-[11px] font-extrabold pointer-events-none"
                        >
                          {node.value}
                        </text>

                        <text
                          dy="9"
                          textAnchor="middle"
                          fill="#E0E7FF"
                          className="font-mono text-[8px] font-bold pointer-events-none"
                        >
                          p:{node.priority}
                        </text>

                        <title>{`Chave: ${node.value} | Prioridade: ${node.priority}${isHighlighted ? ` - ${highlight?.name}` : ''}`}</title>
                      </motion.g>
                    );
                  }

                  return (
                    <motion.g
                      key={node.id}
                      initial={{ x: node.x, y: node.y, opacity: 0, scale: 0.4 }}
                      animate={{ x: node.x, y: node.y, opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.4 }}
                      transition={{ type: 'spring', stiffness: 100, damping: 16 }}
                      className="cursor-help group"
                    >
                      {highlight && (
                        <circle
                          r="25"
                          fill="none"
                          stroke={highlight.stroke}
                          strokeWidth={highlight.strokeWidth}
                          className={isActive ? 'animate-ring-pulse' : ''}
                        />
                      )}

                      <circle
                        r="18"
                        fill={node.color === 'RED' ? '#EF4444' : '#1E293B'}
                        stroke={node.color === 'RED' ? '#B91C1C' : '#0F172A'}
                        strokeWidth="2"
                        className="transition-all duration-200 hover:stroke-[4px] hover:stroke-slate-400"
                      />

                      <text
                        dy=".35em"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        className="font-sans text-xs font-bold pointer-events-none"
                      >
                        {node.value}
                      </text>

                      <title>{`Nó: ${node.value} (${node.color === 'RED' ? 'Vermelho' : 'Preto'})${isHighlighted ? ` - ${highlight?.name}` : ''}`}</title>
                    </motion.g>
                  );
                })}
              </AnimatePresence>
            </g>
          </g>
        </svg>
      )}
    </div>
  );
}
