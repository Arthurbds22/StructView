export class TreapNode {
  id: string;
  value: number;
  priority: number;
  left: TreapNode | null = null;
  right: TreapNode | null = null;
  parent: TreapNode | null = null;

  constructor(value: number, priority: number) {
    this.value = value;
    this.priority = priority;
    this.id = `treap-${value}-${Math.random().toString(36).substring(2, 7)}`;
  }
}
