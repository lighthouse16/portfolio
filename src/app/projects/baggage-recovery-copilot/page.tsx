import CaseStudy from "@/components/CaseStudy";
import { BAGGAGE_CASE } from "@/data/caseStudies";
import BaggageArchitectureDiagram from "./BaggageArchitectureDiagram";
import BaggageBenchmarkVisual from "./BaggageBenchmarkVisual";

export default function BaggageCaseStudy() {
  return (
    <CaseStudy
      data={BAGGAGE_CASE}
      resultsVisual={<BaggageBenchmarkVisual />}
      architectureDiagrams={<BaggageArchitectureDiagram />}
    />
  );
}
