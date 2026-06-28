export type Color = 'RED' | 'BLACK';

export class RBNode {
  id: string;
  value: number;
  color: Color;
  left: RBNode | null = null;
  right: RBNode | null = null;
  parent: RBNode | null = null;

  constructor(value: number, color: Color = 'RED') {
    this.value = value;
    this.color = color;
    this.id = `node-${value}-${Math.random().toString(36).substring(2, 7)}`;
  }
}
