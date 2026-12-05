import { UnitConverter } from "../../components/unit-converter.tsx";
import { lengthUnits } from "../../lib/units.ts";

export default function LengthConverter() {
  return <UnitConverter units={lengthUnits} initial="m" />;
}
