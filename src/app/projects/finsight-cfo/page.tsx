import CaseStudy from "@/components/CaseStudy";
import { FINSIGHT_CASE } from "@/data/caseStudies";
import FinSightArchitectureDiagram from "./FinSightArchitectureDiagram";
import FinSightBenchmarkVisual from "./FinSightBenchmarkVisual";

export default function FinSightCaseStudy() {
  return (
    <CaseStudy
      data={FINSIGHT_CASE}
      resultsVisual={<FinSightBenchmarkVisual />}
      architectureDiagrams={<FinSightArchitectureDiagram />}
    />
  );
}
