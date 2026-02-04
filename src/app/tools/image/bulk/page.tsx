import { BulkProcessor } from './BulkProcessor';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Bulk Image Processor
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
            Efficiency at scale. Apply compression, conversion, and resizing to hundreds of images at once.
        </p>
      </div>
      
      <BulkProcessor />
    </div>
  );
}
