import { VideoConverter } from './VideoConverter';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Video Converter
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto">
            Convert videos directly in your browser. Supports MP4, WebM, and MKV formats.
        </p>
      </div>
      
      <VideoConverter />

      <ToolFAQ 
        items={[
          {
            question: "Which video formats are supported for browser-side conversion?",
            answer: "You can convert between MP4 (H.264), WebM (VP9), MKV, MOV (QuickTime), AVI, and FLV. Our engine uses FFmpeg.wasm to provide desktop-class video processing directly in your tab."
          },
          {
            question: "Does the size of the video file matter?",
            answer: "Browser-side processing is limited by your system's RAM. For the best experience, we recommend files under 500MB. Larger files may cause the browser tab to refresh depending on your hardware."
          },
          {
            question: "Is local video conversion faster than cloud conversion?",
            answer: "It eliminates the time spent uploading and downloading from a server. The actual processing speed depends on your CPU, but the total time-to-result is often much faster for medium-sized files."
          },
          {
            question: "Are my private videos safe using MegaBox?",
            answer: "Absolutely. Zero bytes of your video data are sent to our servers. All transcoding happens in a sandboxed Web Worker on your local machine."
          }
        ]} 
      />
    </div>
  );
}
