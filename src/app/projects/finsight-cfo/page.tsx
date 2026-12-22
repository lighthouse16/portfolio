import CaseStudy from "@/components/CaseStudy";
import { FINSIGHT_CASE } from "@/data/caseStudies";
import FinSightArchitectureDiagram from "./FinSightArchitectureDiagram";

export default function FinSightCaseStudy() {
  return (
    <CaseStudy
      data={FINSIGHT_CASE}
      architectureDiagrams={<FinSightArchitectureDiagram />}
    />
  );
}
