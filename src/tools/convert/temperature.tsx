import { UnitConverter } from "../../components/unit-converter.tsx";
import { temperatureUnits } from "../../lib/units.ts";

export default function TemperatureConverter() {
  return <UnitConverter units={temperatureUnits} initial="c" start="0" />;
}
