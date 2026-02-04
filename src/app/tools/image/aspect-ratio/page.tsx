import { AspectRatioChanger } from './AspectRatioChanger';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Aspect Ratio Changer
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
            Fit your images into any aspect ratio. Choose between letterboxing with custom colors or intelligent cropping.
        </p>
      </div>
      
      <AspectRatioChanger />
    </div>
  );
}
