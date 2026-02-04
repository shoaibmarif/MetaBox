import { VideoReverse } from './VideoReverse';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Video Reverse
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
            Create creative rewinding effects. Flip your video and audio to play backwards instantly.
        </p>
      </div>
      
      <VideoReverse />

      <ToolFAQ 
        items={[
          {
            question: "How does the Video Reverse tool work?",
            answer: "It uses a specialized FFmpeg filter called 'reverse' to re-index the video frames in backward order. It also applies an 'areverse' filter to ensure the audio matches the reversed motion perfectly."
          },
          {
            question: "Will the reversed video maintain its original quality?",
            answer: "Yes. We use an 'ultrafast' preset with high quality flags to ensure that the reversed output looks virtually identical to the original video, just playing backward."
          },
          {
            question: "How long does it take to reverse a video?",
            answer: "Reversing a video is a memory-intensive task because the engine needs to process frames in reverse order. For a 1-minute 1080p video, it typically takes 30-60 seconds depending on your CPU."
          },
          {
            question: "Can I reverse both audio and video together?",
            answer: "Yes, our tool automatically synchronizes the reversal of both the visual stream and the audio track, creating a seamless 'rewind' effect."
          }
        ]} 
      />
    </div>
  );
}
