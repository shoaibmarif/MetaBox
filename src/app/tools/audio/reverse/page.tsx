import { AudioReverse } from './AudioReverse';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Audio Reverse
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
            Flip your sound and music to play backwards. Great for creative sound design and discovering hidden secrets.
        </p>
      </div>
      
      <AudioReverse />

      <ToolFAQ 
        items={[
          {
            question: "How is the audio reversed in the browser?",
            answer: "We use FFmpeg.wasm with the 'areverse' filter. This processes the audio samples and re-orders them from end to beginning, creating a perfect backward playback effect without changing the pitch."
          },
          {
            question: "Can I reverse any audio file format?",
            answer: "Yes, you can upload MP3, WAV, FLAC, M4A, and more. Our engine will process the source and provide you with a reversed version in high-quality MP3 format."
          },
          {
            question: "Is there a limit on the length of the audio file?",
            answer: "For the best performance, we recommend files under 10 minutes. Reversing involves intensive processing, and very long files may take a moment to process in the browser's memory."
          },
          {
            question: "What are some practical uses for reversing audio?",
            answer: "Reversing audio is popular in sound design for creating 'whoosh' effects, backmasking experiments, or discovering new rhythmic patterns in music production."
          }
        ]} 
      />
    </div>
  );
}
