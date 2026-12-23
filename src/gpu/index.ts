import type { Backend } from './backend.ts';
import { createWebGL2 } from './webgl2.ts';

/** WebGPU where it works, WebGL2 everywhere else. `prefer` forces one of them, for testing. */
export async function createBackend(canvas: HTMLCanvasElement, prefer?: string | null): Promise<Backend | null> {
  if (prefer !== 'webgl2' && navigator.gpu) {
    try {
      const { createWebGPU } = await import('./webgpu.ts');
      const backend = await createWebGPU(canvas);
      if (backend) return backend;
    } catch (error) {
      console.warn('WebGPU did not start, using WebGL2.', error);
    }
  }
  if (prefer === 'webgpu') return null;
  return createWebGL2(canvas);
}
