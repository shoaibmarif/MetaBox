import { EXIFTool } from './EXIFTool';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            EXIF Viewer & Remover
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
            Inspect detailed camera metadata (location, settings, date) or strip it entirely to protect your privacy.
        </p>
      </div>
      
      <EXIFTool />
    </div>
  );
}
