import { useState } from 'react';

export type WebGLTier = 'high' | 'mid' | 'low' | 'unsupported';

function detectWebGLTier(): WebGLTier {
  if (typeof window === 'undefined') return 'unsupported';

  const canvas = document.createElement('canvas');
  const gl =
    canvas.getContext('webgl2') ||
    canvas.getContext('webgl') ||
    (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);

  if (!gl) return 'unsupported';

  const webgl = gl as WebGLRenderingContext;
  const debugInfo = webgl.getExtension('WEBGL_debug_renderer_info');

  if (!debugInfo) return 'mid';

  const renderer = (
    webgl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) as string
  ).toLowerCase();

  if (
    renderer.includes('swiftshader') ||
    renderer.includes('llvmpipe') ||
    renderer.includes('software') ||
    renderer.includes('mesa')
  ) {
    return 'low';
  }

  if (
    renderer.includes('rtx') ||
    renderer.includes('gtx') ||
    renderer.includes('rx ') ||
    renderer.includes('radeon') ||
    renderer.includes('apple m')
  ) {
    return 'high';
  }

  return 'mid';
}

interface WebGLInfo {
  tier: WebGLTier;
  supported: boolean;
  isHigh: boolean;
  isMid: boolean;
  isLow: boolean;
}

// Run detection once at module level so it's stable across renders
const detectedTier: WebGLTier =
  typeof window === 'undefined' ? 'unsupported' : detectWebGLTier();

export function useWebGLSupport(): WebGLInfo {
  // Use lazy initializer so setState is never called inside an effect
  const [tier] = useState<WebGLTier>(() => detectedTier);
  const supported = tier !== 'unsupported';

  return {
    tier,
    supported,
    isHigh: tier === 'high',
    isMid: tier === 'mid',
    isLow: tier === 'low',
  };
}
