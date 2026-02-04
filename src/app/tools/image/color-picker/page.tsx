import { ColorPickerTool } from './ColorPickerTool';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Image Color Picker
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
            Extract exact hex, rgb, and hsl codes from your images. Simply click any pixel to pick its color.
        </p>
      </div>
      
      <ColorPickerTool />
    </div>
  );
}
