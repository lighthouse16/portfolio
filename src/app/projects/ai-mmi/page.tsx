import CaseStudy from "@/components/CaseStudy";
import { AI_MMI_CASE } from "@/data/caseStudies";
import AiMmiMigrationDiagram from "./AiMmiMigrationDiagram";

export default function AiMmiCaseStudy() {
  return <CaseStudy data={AI_MMI_CASE} architectureDiagrams={<AiMmiMigrationDiagram />} />;
}
