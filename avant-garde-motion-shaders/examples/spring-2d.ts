export class Spring2D {
  x: number;
  y: number;
  vx = 0;
  vy = 0;

  constructor(x = 0, y = 0, public stiffness = 280, public damping = 22) {
    this.x = x;
    this.y = y;
  }

  step(targetX: number, targetY: number, dt: number) {
    const safeDt = Math.min(dt, 0.033);
    const ax = -this.stiffness * (this.x - targetX) - this.damping * this.vx;
    const ay = -this.stiffness * (this.y - targetY) - this.damping * this.vy;
    this.vx += ax * safeDt;
    this.vy += ay * safeDt;
    this.x += this.vx * safeDt;
    this.y += this.vy * safeDt;
  }
}

export function applyScrollSkew(element: HTMLElement, scrollVelocity: number) {
  const skewDeg = Math.max(-6, Math.min(6, scrollVelocity * 0.08));
  element.style.transform = `translate3d(0,0,0) skewY(${skewDeg.toFixed(2)}deg)`;
}
