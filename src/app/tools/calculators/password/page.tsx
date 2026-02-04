import { PasswordGenerator } from './PasswordGenerator';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Secure Password Generator
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
             Generate high-entropy, crytographically strong passwords. Customize length and character sets instantly.
        </p>
      </div>
      
      <PasswordGenerator />
    </div>
  );
}
