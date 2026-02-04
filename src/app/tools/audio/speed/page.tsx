import { AudioSpeedTool } from './AudioSpeedTool';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Speed & Pitch Controller
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
            Change the tempo of your audio without affecting the pitch, or experiment with frequency shifts for creative effects.
        </p>
      </div>
      
      <AudioSpeedTool />
    </div>
  );
}
