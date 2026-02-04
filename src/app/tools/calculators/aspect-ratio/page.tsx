import { AspectRatioCalculator } from './AspectRatioCalculator';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Aspect Ratio Calculator
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
             Calculate dimensions and ratios for images, videos, and displays. Sync width and height effortlessly.
        </p>
      </div>
      
      <AspectRatioCalculator />
    </div>
  );
}
