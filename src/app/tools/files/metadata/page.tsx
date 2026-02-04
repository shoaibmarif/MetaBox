import { MetadataViewer } from './MetadataViewer';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Metadata Viewer
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto">
            View hidden EXIF, IPTC, and XMP data in your photos. Private and secure client-side analysis.
        </p>
      </div>
      
      <MetadataViewer />
    </div>
  );
}
