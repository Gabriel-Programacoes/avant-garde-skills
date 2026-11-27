import React, { useEffect, useRef } from 'react';

const VERTEX_SHADER = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

export function ShaderStage({
  fragmentSource,
  className = 'w-full h-full block',
}: {
  fragmentSource: string;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl2', { antialias: false, depth: false, powerPreference: 'high-performance' });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(sh));
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, fragmentSource);
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const locPos = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(locPos);
    gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'u_resolution');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uPointer = gl.getUniformLocation(prog, 'u_pointer');
    const uVelocity = gl.getUniformLocation(prog, 'u_velocity');
    const uReduced = gl.getUniformLocation(prog, 'u_reduced');

    let rafId = 0;
    let isVisible = true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1.0 : 0.0;
    const targetPtr = { x: 0.5, y: 0.5 };
    const curPtr = { x: 0.5, y: 0.5 };
    let vel = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    io.observe(canvas);

    const onPointerMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      targetPtr.x = (e.clientX - r.left) / Math.max(1, r.width);
      targetPtr.y = 1.0 - (e.clientY - r.top) / Math.max(1, r.height);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let lastTime = performance.now();
    const render = (now: number) => {
      const dt = Math.min(0.1, (now - lastTime) * 0.001);
      lastTime = now;

      if (isVisible && !document.hidden) {
        const k = 1.0 - Math.exp(-10.0 * dt);
        const dx = targetPtr.x - curPtr.x;
        const dy = targetPtr.y - curPtr.y;
        curPtr.x += dx * k;
        curPtr.y += dy * k;
        vel = vel * 0.9 + Math.hypot(dx, dy) * 8.0 * 0.1;

        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uTime, reduced ? 12.4 : now * 0.001);
        gl.uniform2f(uPointer, curPtr.x, curPtr.y);
        gl.uniform1f(uVelocity, reduced ? 0.0 : vel);
        gl.uniform1f(uReduced, reduced);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      if (!reduced) rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buf);
    };
  }, [fragmentSource]);

  return <canvas ref={canvasRef} className={className} />;
}
