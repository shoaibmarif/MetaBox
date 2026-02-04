import { AudioAdjuster } from './AudioAdjuster';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Volume & Fades
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
            Fine-tune your audio levels. Amplify sound, normalize volume, or add professional fade-in and fade-out effects.
        </p>
      </div>
      
      <AudioAdjuster />
    </div>
  );
}
