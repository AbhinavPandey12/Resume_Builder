import { useTemplateTitles } from '@/stores/useSectionTitleStore';
import { EditableResumeSection } from '@/helpers/common/components/EditableResumeSection';
import { columns, padding, spacing } from '@/helpers/resume-style/styles';
import { useResumeStyleStore } from '@/stores/useResumeStyleStore';
import { useContext, useLayoutEffect, useRef, useState } from 'react';
import { useSectionLayoutRuntime } from '@/helpers/section-layout';
import { StateContext } from '@/modules/builder/resume/ResumeLayout';
import { pageStyle } from '@/templates/components/primitives/layoutPrimitives';
import { ResumePresentation, useResumePalette } from '@/templates/components/theme';
import { TemplateRegion } from '@/templates/designs/integration/TemplateRegion';
import { GridAwards } from '@/templates/components/awards';
import { GridEducation } from '@/templates/components/education';
import { GridExperience } from '@/templates/components/experience';
import { ExecutiveProfile } from '@/templates/components/profile';
import { GridGroupedSkills } from '@/templates/components/skills';
import { GridTextSection } from '@/templates/components/text';

export default function ExecutiveTemplate() {
  const switched = useResumeStyleStore((state) => state.settings.switchColumns === true);
  const secondaryPercent = useResumeStyleStore((state) => state.settings.secondaryColumnPercent);
  const titles = useTemplateTitles('executive');
  const data = useContext(StateContext);
  const { regions } = useSectionLayoutRuntime();
  const resumePalette = useResumePalette();
  const basics = data.basics;
  const paper = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState({ scale: 1, height: undefined as number | undefined });

  // Measure untransformed content so single-page A4 output avoids bottom clipping.
  useLayoutEffect(() => {
    const content = paper.current;
    const page = content?.closest('.resume-page-content');
    if (!content || !page) return;
    const measure = () => {
      const available = page.clientHeight - 1;
      if (available <= 0) return;
      content.style.width = '100%';
      if (!content.offsetHeight) return;
      let scale = 1;
      if (content.offsetHeight > available) {
        let low = 0.01;
        let high = 1;
        for (let i = 0; i < 16; i++) {
          const candidate = (low + high) / 2;
          content.style.width = `${100 / candidate}%`;
          if (content.offsetHeight * candidate <= available) low = candidate;
          else high = candidate;
        }
        scale = low;
      }
      content.style.width = `${100 / scale}%`;
      const height = content.offsetHeight * scale;
      setFit((previous) =>
        previous.scale === scale && previous.height === height ? previous : { scale, height }
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    observer.observe(page);
    document.fonts?.ready.then(measure);
    window.addEventListener('beforeprint', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('beforeprint', measure);
    };
  }, []);

  const renderSection = (id: string) => {
    switch (id) {
      case 'education':
        return <GridEducation title={titles.education} items={data.education} />;
      case 'objective':
        return <GridTextSection title={titles.objective} html={basics.objective} />;
      case 'summary':
        return <GridTextSection title={titles.summary} html={basics.summary} />;
      case 'skills':
        return (
          <GridGroupedSkills
            title={titles.skills}
            groups={[
              { label: 'Programming Languages', items: data.skills.languages },
              {
                label: 'Frameworks & Libraries',
                items: data.skills.frameworks.concat(data.skills.libraries),
              },
              {
                label: 'Databases & Technologies',
                items: data.skills.databases.concat(data.skills.technologies),
              },
              { label: 'Practices & Methodology', items: data.skills.practices },
              { label: 'Development Tools', items: data.skills.tools },
            ]}
          />
        );
      case 'achievements':
        return <GridTextSection title={titles.achievements} html={data.activities.achievements} />;
      case 'awards':
        return <GridAwards title={titles.awards} items={data.awards} />;
      case 'work':
        return <GridExperience title={titles.work} items={data.work} />;
      case 'involvement':
        return <GridTextSection title={titles.involvement} html={data.activities.involvements} />;
      default:
        return null;
    }
  };

  return (
    <ResumePresentation value="boxed">
      <div style={{ height: fit.height, width: '100%' }}>
        <div
          ref={paper}
          style={{
            ...pageStyle(resumePalette),
            height: 'auto',
            padding: padding('16px 16px'),
            display: 'grid',
            alignContent: 'start',
            gridTemplateColumns: columns(
              'minmax(0, 53fr) minmax(0, 47fr)',
              false,
              secondaryPercent,
              switched
            ),
            columnGap: spacing('column', 8),
            width: `${100 / fit.scale}%`,
            transform: `scale(${fit.scale})`,
            transformOrigin: 'top left',
          }}
        >
          <div style={{ minWidth: 0, order: switched ? 1 : undefined }}>
            <EditableResumeSection id="basics">
              <ExecutiveProfile basics={basics} />
            </EditableResumeSection>
            <TemplateRegion regionId="left" items={regions.left} renderSection={renderSection} />
          </div>
          <TemplateRegion regionId="right" items={regions.right} renderSection={renderSection} />
        </div>
      </div>
    </ResumePresentation>
  );
}
