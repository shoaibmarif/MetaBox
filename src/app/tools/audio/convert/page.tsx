import { AudioConverter } from './AudioConverter';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Audio Converter
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto">
            Convert audio files (MP3, WAV, OGG, AAC) instantly. Powered by FFmpeg.wasm for high fidelity.
        </p>
      </div>
      
      <AudioConverter />

      <ToolFAQ 
        items={[
          {
            question: "Which audio formats can I convert here?",
            answer: "MegaBox supports professional-grade conversion for MP3, WAV (lossless), FLAC (lossless), M4A, AAC, and OGG. Our engine ensures high bit-depth preservation during the process."
          },
          {
            question: "Is there a limit on the number of audio files I can convert?",
            answer: "No. Since all processing happens on your local machine using FFmpeg.wasm, we don't impose any cloud-based limits. You can process your entire library one by one or in small batches."
          },
          {
            question: "How secure is this online audio converter?",
            answer: "It is the most secure way to convert audio. Your files never leave your computer. We use WebAssembly to bring the conversion engine to your browser, eliminating the need for server uploads."
          },
          {
            question: "Can I convert video files to MP3 using this tool?",
            answer: "While this is a dedicated audio converter, we have a specific 'Extract Audio' tool in the Audio menu designed specifically for stripping high-quality audio from video containers."
          }
        ]} 
      />
    </div>
  );
}
