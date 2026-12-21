import CaseStudy from "@/components/CaseStudy";
import { APPLYNK_CASE } from "@/data/caseStudies";
import ArchitectureDiagrams from "./ArchitectureDiagrams";

export default function AppLynkCaseStudy() {
  return <CaseStudy data={APPLYNK_CASE} architectureDiagrams={<ArchitectureDiagrams />} />;
}
