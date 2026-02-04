import { WatermarkTool } from './WatermarkTool';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Image Watermark
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
            Protect your work with custom watermarks. Add text signatures or upload your logo and position it perfectly.
        </p>
      </div>
      
      <WatermarkTool />
    </div>
  );
}
