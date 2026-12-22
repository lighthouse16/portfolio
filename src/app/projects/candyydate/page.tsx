import CaseStudy from "@/components/CaseStudy";
import { CANDYYDATE_CASE } from "@/data/caseStudies";
import CandyydateTransactionDiagram from "./CandyydateTransactionDiagram";

export default function CandyydateCaseStudy() {
  return <CaseStudy data={CANDYYDATE_CASE} architectureDiagrams={<CandyydateTransactionDiagram />} />;
}
