import styled from '@emotion/styled';
import { spacing } from '@/helpers/resume-style/styles';
import { GridRowSection } from '../primitives/GridRowSection';
import { RichText } from '../primitives/RichText';
import { formatDateRange } from '../primitives/formatDateRange';
import { useSurfacePalette } from '../theme';
import type { ExperienceItem, ItemsProps } from '../types';

const GridExperienceBody = styled.div`
  & p {
    margin: 2px 0;
  }
  & ul,
  & ol {
    margin: 4px 0 0;
    padding-left: 16px;
    list-style-type: disc;
  }
  & li {
    margin-bottom: 2px;
  }
`;

/** Framed grid row rendering work experience & project items in a single cell. */
export function GridExperience({
  items,
  title = 'Experience & Projects',
}: ItemsProps<ExperienceItem>) {
  const p = useSurfacePalette();
  if (!items.length) return null;

  return (
    <GridRowSection title={title}>
      {items.map((item, index) => {
        const dateText = formatDateRange(item.startDate, item.endDate, item.isWorkingHere);
        const duration = [dateText, item.years].filter(Boolean).join(' · ');
        return (
          <div
            key={item.id || index}
            style={{
              marginBottom: index === items.length - 1 ? 0 : spacing('entry', 10),
              minWidth: 0,
            }}
          >
            <div style={{ fontWeight: 700 }}>
              {item.name}
              {item.position ? ` – ${item.position}` : ''}
            </div>
            {duration && (
              <div style={{ marginTop: 1 }}>
                <strong>Duration:</strong> {duration}
              </div>
            )}
            <GridExperienceBody>
              <RichText html={item.summary} p={p} />
            </GridExperienceBody>
          </div>
        );
      })}
    </GridRowSection>
  );
}
