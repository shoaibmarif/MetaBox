import { ComparisonSliderTool } from './ComparisonSliderTool';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Before / After Slider
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
            Visualize the impact of your edits. Upload two images and compare them side-by-side with an interactive slider.
        </p>
      </div>
      
      <ComparisonSliderTool />
    </div>
  );
}
