import CaseStudy from "@/components/CaseStudy";
import { BAGGAGE_CASE } from "@/data/caseStudies";
import BaggageArchitectureDiagram from "./BaggageArchitectureDiagram";

export default function BaggageCaseStudy() {
  return <CaseStudy data={BAGGAGE_CASE} architectureDiagrams={<BaggageArchitectureDiagram />} />;
}
