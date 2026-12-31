import type { DomainId, DomainPalette } from '@/types';

export const WAVE_SPECTRUM_HEX = {
  light: ['#7e22ce', '#e11d48', '#ca8a04', '#4d7c0f', '#ea580c'] as const,
  dark: ['#c084fc', '#fe8497', '#facc15', '#84cc16', '#fb923c'] as const,
};

export const DOMAIN_PALETTES: Record<DomainId, DomainPalette> = {
  'intelligence-computation': {
    cssVar: 'var(--wave-violet)',
    softCssVar: 'var(--wave-violet-soft)',
    lightHex: '#7e22ce',
    darkHex: '#c084fc',
    secondaryLightHex: '#e11d48',
    secondaryDarkHex: '#fe8497',
  },
  'quantum-information': {
    cssVar: 'var(--wave-rose)',
    softCssVar: 'var(--wave-rose-soft)',
    lightHex: '#e11d48',
    darkHex: '#fe8497',
    secondaryLightHex: '#7e22ce',
    secondaryDarkHex: '#c084fc',
  },
  'physics-mathematics': {
    cssVar: 'var(--wave-gold)',
    softCssVar: 'var(--wave-gold-soft)',
    lightHex: '#ca8a04',
    darkHex: '#facc15',
    secondaryLightHex: '#e11d48',
    secondaryDarkHex: '#fe8497',
  },
  'robotics-autonomous': {
    cssVar: 'var(--wave-lime)',
    softCssVar: 'var(--wave-lime-soft)',
    lightHex: '#4d7c0f',
    darkHex: '#84cc16',
    secondaryLightHex: '#ca8a04',
    secondaryDarkHex: '#facc15',
  },
  'astronomy-space': {
    cssVar: 'var(--wave-orange)',
    softCssVar: 'var(--wave-orange-soft)',
    lightHex: '#ea580c',
    darkHex: '#fb923c',
    secondaryLightHex: '#ca8a04',
    secondaryDarkHex: '#facc15',
  },
};

export function getDomainPalette(domainId: DomainId): DomainPalette {
  return DOMAIN_PALETTES[domainId];
}
