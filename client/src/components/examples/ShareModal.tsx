import { useState } from 'react';
import ShareModal from '../ShareModal';
import { Button } from '@/components/ui/button';

export default function ShareModalExample() {
  const [isOpen, setIsOpen] = useState(true);
  
  const mockPrompt = {
    id: '1',
    type: 'truth' as const,
    text: "What's the most embarrassing thing you've done in front of a crush?"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-primary/5 p-6 flex items-center justify-center">
      <Button onClick={() => setIsOpen(true)}>Open Share Modal</Button>
      <ShareModal 
        prompt={mockPrompt}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
}
