import Color from 'color';
import type { ReactNode } from 'react';
import { bodySize, font, lineHeight, roleSize, spacing } from '@/helpers/resume-style/styles';
import { useSurfacePalette, withAlpha, type ResumePalette } from '../theme';
import type { SectionProps } from '../types';

function contrastOn(background: string, preferred: string): string {
  try {
    if (Color(background).contrast(Color(preferred)) >= 4.5) return preferred;
    return Color(background).isLight() ? '#111827' : '#ffffff';
  } catch {
    return preferred;
  }
}

export function getGridPalette(p: ResumePalette) {
  let labelBg = '#d8dee6';
  let headerBg = '#c4cdd8';
  try {
    labelBg = Color(p.primary).mix(Color(p.bg), 0.84).hex();
    headerBg = Color(p.primary).mix(Color(p.bg), 0.75).hex();
  } catch {
    /* keep neutral slate fallbacks */
  }
  return {
    borderColor: withAlpha(p.text, 0.42),
    labelBg,
    labelText: contrastOn(labelBg, p.text),
    headerBg,
    headerText: contrastOn(headerBg, p.text),
  };
}

export function GridRowSection({
  title,
  children,
}: SectionProps & {
  title: string;
  children: ReactNode;
}) {
  const p = useSurfacePalette();
  const gp = getGridPalette(p);

  return (
    <section
      style={{
        minWidth: 0,
        maxWidth: '100%',
        overflowWrap: 'anywhere',
        border: `1px solid ${gp.borderColor}`,
        padding: 3,
        display: 'grid',
        gridTemplateColumns: '94px minmax(0, 1fr)',
        gap: 3,
        marginBottom: `var(--resume-section-margin-bottom, ${spacing('section', 6)})`,
        background: p.bg,
        color: p.text,
        fontFamily: font(p.bodyFont),
      }}
    >
      <div
        style={{
          background: gp.labelBg,
          border: `1px solid ${gp.borderColor}`,
          padding: '8px 6px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          minWidth: 0,
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: roleSize('heading', 10.5),
            fontWeight: 700,
            lineHeight: 1.25,
            color: gp.labelText,
            fontFamily: font(p.headingFont),
          }}
        >
          {title}
        </h3>
      </div>
      <div
        style={{
          background: p.bg,
          border: `1px solid ${gp.borderColor}`,
          padding: '6px 8px',
          minWidth: 0,
          fontSize: bodySize(10),
          lineHeight: `var(--resume-section-line-height, ${lineHeight(1.35)})`,
        }}
      >
        {children}
      </div>
    </section>
  );
}
