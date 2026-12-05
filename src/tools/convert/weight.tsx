import { UnitConverter } from "../../components/unit-converter.tsx";
import { formatNumber } from "../../lib/format.ts";
import { kgToStonePounds, weightUnits } from "../../lib/units.ts";

export default function WeightConverter() {
  return (
    <UnitConverter
      units={weightUnits}
      initial="kg"
      extra={(kg) => {
        const { stone, pounds } = kgToStonePounds(kg);
        return <p><strong>{stone} st {formatNumber(pounds, 1)} lb</strong> in stone and pounds</p>;
      }}
    />
  );
}
