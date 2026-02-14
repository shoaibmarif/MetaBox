import { ImageFilters } from './ImageFilters';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Image Filters
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto">
            Apply professional filters and adjustments (Brightness, Contrast, Blur, etc.) instantly.
        </p>
      </div>
      
      <ImageFilters />
    </div>
  );
}
