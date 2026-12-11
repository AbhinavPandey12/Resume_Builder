import { bodySize, font, roleSize, spacing } from '@/helpers/resume-style/styles';
import { getGridPalette } from '../primitives/GridRowSection';
import { useSurfacePalette } from '../theme';
import type { ProfileBasics } from '../types';

/** Two-part framed header with portrait photo and stacked Name / Expertise bands. */
export function ExecutiveProfile({ basics }: { basics: ProfileBasics }) {
  const p = useSurfacePalette();
  const gp = getGridPalette(p);

  return (
    <header
      style={{
        minWidth: 0,
        border: `1px solid ${gp.borderColor}`,
        padding: 3,
        display: 'grid',
        gridTemplateColumns: basics.image ? '94px minmax(0, 1fr)' : 'minmax(0, 1fr)',
        gap: 3,
        marginBottom: `var(--resume-section-margin-bottom, ${spacing('section', 6)})`,
        background: p.bg,
        fontFamily: font(p.bodyFont),
      }}
    >
      {basics.image && (
        <div
          style={{
            border: `1px solid ${gp.borderColor}`,
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'stretch',
            background: p.bg,
          }}
        >
          <img
            src={basics.image}
            alt={`${basics.name || 'Profile'} portrait`}
            style={{
              width: '100%',
              height: '100%',
              minHeight: 78,
              maxHeight: 102,
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
        <div
          style={{
            background: gp.headerBg,
            border: `1px solid ${gp.borderColor}`,
            padding: '7px 10px',
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            minWidth: 0,
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: roleSize('name', 16),
              fontWeight: 500,
              lineHeight: 1.2,
              color: gp.headerText,
              fontFamily: font(p.headingFont),
              overflowWrap: 'anywhere',
            }}
          >
            Name : {basics.name || 'Profile'}
          </h1>
        </div>
        <div
          style={{
            background: gp.headerBg,
            border: `1px solid ${gp.borderColor}`,
            padding: '7px 10px',
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            minWidth: 0,
          }}
        >
          <div
            style={{
              fontSize: bodySize(12),
              fontWeight: 500,
              lineHeight: 1.25,
              color: gp.headerText,
              overflowWrap: 'anywhere',
            }}
          >
            Area of Expertise: {basics.label}
          </div>
        </div>
      </div>
    </header>
  );
}
