import { UnitConverter } from "../../components/unit-converter.tsx";
import { speedUnits } from "../../lib/units.ts";

export default function SpeedConverter() {
  return <UnitConverter units={speedUnits} initial="kmh" start="36" />;
}
