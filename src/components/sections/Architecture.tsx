import { ArchitectureExplorer } from "../../features/architecture/ArchitectureExplorer";
import { Section, SectionHeader } from "../common/Section";

export function Architecture() {
  return (
    <Section id="architecture" labelledBy="architecture-title">
      <SectionHeader
        id="architecture-title"
        eyebrow="Architecture"
        title="How modern applications are put together"
        intro="Two illustrative maps, one for a business application and one for an AI workflow. Select any step to see what it does."
      />
      <ArchitectureExplorer />
    </Section>
  );
}
