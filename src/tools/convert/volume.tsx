import { UnitConverter } from "../../components/unit-converter.tsx";
import { volumeUnits } from "../../lib/units.ts";

export default function VolumeConverter() {
  return (
    <div className="stack">
      <UnitConverter units={volumeUnits} initial="l" />
      <p className="notice">Spoons and cups here are the metric ones used in UK recipes: 5 ml, 15 ml and 250 ml. UK pints are 568 ml. US cups and fluid ounces are listed separately because American recipes use different ones.</p>
    </div>
  );
}
