import { spacing } from '@/helpers/resume-style/styles';
import { GridRowSection } from '../primitives/GridRowSection';
import { formatDateRange } from '../primitives/formatDateRange';
import type { EducationItem, ItemsProps } from '../types';

/** Framed grid row rendering education qualifications as concise bulleted entries. */
export function GridEducation({
  items,
  title = 'Education & Qualifications',
}: ItemsProps<EducationItem>) {
  if (!items.length) return null;
  return (
    <GridRowSection title={title}>
      {items.map((item, index) => {
        const degree = [item.studyType, item.area].filter(Boolean).join(' – ');
        const dates = formatDateRange(item.startDate, item.endDate, item.isStudyingHere);
        const details = [degree, item.institution, dates, item.score].filter(Boolean).join(', ');
        return (
          <div
            key={item.id || index}
            style={{
              marginBottom: index === items.length - 1 ? 0 : spacing('entry', 6),
            }}
          >
            {item.studyType && <div style={{ fontWeight: 700 }}>{item.studyType}</div>}
            <ul style={{ margin: '2px 0 0', paddingLeft: 16, listStyleType: 'disc' }}>
              <li>{details}</li>
            </ul>
          </div>
        );
      })}
    </GridRowSection>
  );
}
