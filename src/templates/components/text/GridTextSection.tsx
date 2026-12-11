import styled from '@emotion/styled';
import { GridRowSection } from '../primitives/GridRowSection';
import { RichText } from '../primitives/RichText';
import { hasContent } from '../primitives/content';
import { useSurfacePalette } from '../theme';
import type { TextProps } from '../types';

const GridTextBody = styled.div`
  & p {
    margin: 0 0 4px;
  }
  & p:last-child {
    margin-bottom: 0;
  }
  & ul,
  & ol {
    margin: 2px 0;
    padding-left: 16px;
    list-style-type: disc;
  }
`;

/** Framed grid row rendering rich-text narrative or bulleted content. */
export function GridTextSection({ html, title = 'Summary' }: TextProps) {
  const p = useSurfacePalette();
  if (!hasContent(html)) return null;
  return (
    <GridRowSection title={title}>
      <GridTextBody>
        <RichText html={html!} p={p} />
      </GridTextBody>
    </GridRowSection>
  );
}
