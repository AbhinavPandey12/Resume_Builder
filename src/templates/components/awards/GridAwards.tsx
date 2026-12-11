import { spacing } from '@/helpers/resume-style/styles';
import { GridRowSection } from '../primitives/GridRowSection';
import { RichText } from '../primitives/RichText';
import { formatDate } from '../primitives/formatDateRange';
import { useSurfacePalette } from '../theme';
import type { AwardItem, ItemsProps } from '../types';

/** Framed grid row rendering awards and certifications. */
export function GridAwards({ items, title = 'Awards & Certifications' }: ItemsProps<AwardItem>) {
  const p = useSurfacePalette();
  if (!items.length) return null;
  return (
    <GridRowSection title={title}>
      {items.map((award, index) => (
        <div
          key={award.id || index}
          style={{ marginBottom: index === items.length - 1 ? 0 : spacing('entry', 6) }}
        >
          <div>
            <strong>{award.title}</strong>
            {(award.awarder || formatDate(award.date)) &&
              ` · ${[award.awarder, formatDate(award.date)].filter(Boolean).join(' · ')}`}
          </div>
          {award.summary && <RichText html={award.summary} p={p} />}
        </div>
      ))}
    </GridRowSection>
  );
}
