import { Base64Converter } from './Base64Converter';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Image ↔ Base64
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
            Convert images to Base64 strings for CSS/HTML embedding, or turn Base64 code back into downloadable images.
        </p>
      </div>
      
      <Base64Converter />
    </div>
  );
}
