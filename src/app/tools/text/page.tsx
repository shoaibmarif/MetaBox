import { TextUtilities } from './TextUtilities';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Text Utilities
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
            Essential tools for developers and writers. Generate dummy text, format JSON, or convert Case instantly.
        </p>
      </div>
      
      <TextUtilities />

      <ToolFAQ 
        items={[
          {
            question: "What is included in the Text Utilities suite?",
            answer: "The suite includes a Lorem Ipsum generator for designers, a JSON formatter for developers, a Case Converter (Upper/Lower/Title), and a Base64 Text encoder/decoder. It's an all-in-one hub for daily text manipulation."
          },
          {
            question: "Is it safe to format sensitive JSON data here?",
            answer: "Yes. Unlike other 'JSON formatters' online, we don't send your data to a server. All formatting and conversion happen locally in your browser memory, so your sensitive API keys or data remain secure."
          },
          {
            question: "How does the Lorem Ipsum generator work?",
            answer: "It generates standard placeholder text used in the design industry. You can customize the number of paragraphs to fit your layout perfectly, and copy the result with a single click."
          },
          {
            question: "Can I decode Base64 strings using this tool?",
            answer: "Yes, the Base64 utility supports both encoding plain text into Base64 and decoding valid Base64 strings back into readable text, all instantly and locally."
          }
        ]} 
      />
    </div>
  );
}
