import { ZipCreator } from './ZipCreator';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            ZIP Creator
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto">
             Combine multiple files into a single ZIP archive. Fast and private compression directly on your device.
        </p>
      </div>
      
      <ZipCreator />
    </div>
  );
}
