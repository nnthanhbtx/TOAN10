import React from 'react';
import { THEORY_TIKZ_TAP1A, renderTheoryDiagramTap1A } from './TheoryDiagramsTap1A';
import { THEORY_TIKZ_TAP1B, renderTheoryDiagramTap1B } from './TheoryDiagramsTap1B';
import { THEORY_TIKZ_TAP2, renderTheoryDiagramTap2 } from './TheoryDiagramsTap2';

export const ALL_THEORY_TIKZ_CODES: Record<string, string> = {
  ...THEORY_TIKZ_TAP1A,
  ...THEORY_TIKZ_TAP1B,
  ...THEORY_TIKZ_TAP2,
};

export function getTheoryTikzCode(type?: string): string | null {
  if (!type) return null;
  return ALL_THEORY_TIKZ_CODES[type] ?? null;
}

export function renderTheoryDiagramSvg(type?: string): React.ReactNode | null {
  if (!type) return null;
  return (
    renderTheoryDiagramTap1A(type) ??
    renderTheoryDiagramTap1B(type) ??
    renderTheoryDiagramTap2(type) ??
    null
  );
}
