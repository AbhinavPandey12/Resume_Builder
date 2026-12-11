import { GridRowSection } from '../primitives/GridRowSection';
import type { SectionProps, SkillItem } from '../types';

export type SkillGroup = {
  label: string;
  items: readonly SkillItem[];
};

/** Framed grid row rendering skill categories as inline bold-labeled lists. */
export function GridGroupedSkills({
  groups,
  title = 'Technical Skills',
}: SectionProps & { groups: readonly SkillGroup[] }) {
  const populated = groups.filter((group) => group.items.length > 0);
  if (!populated.length) return null;

  return (
    <GridRowSection title={title}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {populated.map((group) => (
          <div key={group.label}>
            <strong>{group.label}: </strong>
            {group.items.map((item) => item.name).join(', ')}
          </div>
        ))}
      </div>
    </GridRowSection>
  );
}
