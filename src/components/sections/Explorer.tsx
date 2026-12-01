import { TechnologyExplorer } from "../../features/technology-explorer/TechnologyExplorer";
import { Section, SectionHeader } from "../common/Section";

export function Explorer() {
  return (
    <Section id="explorer" tone="warm" labelledBy="explorer-title">
      <SectionHeader
        id="explorer-title"
        eyebrow="Technology explorer"
        title="Tools I use, and tools I am learning"
        intro="Each is marked Practical or Learning. No percentages, because they do not mean anything. AI technologies are all at the learning and prototype stage."
      />
      <TechnologyExplorer />
    </Section>
  );
}
