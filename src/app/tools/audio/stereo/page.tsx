import { StereoConverter } from './StereoConverter';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Mono ↔ Stereo Converter
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
            Switch between mono and stereo channels. Combine dual channels into a single mono track or expand mono to dual channels for better compatibility.
        </p>
      </div>
      
      <StereoConverter />
    </div>
  );
}
