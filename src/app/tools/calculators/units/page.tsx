import { UnitConverter } from './UnitConverter';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Universal Unit Converter
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
             Fast and accurate conversion between metric and imperial units. Convert length, weight, temperature, area, and volume instantly.
        </p>
      </div>
      
      <UnitConverter />
    </div>
  );
}
