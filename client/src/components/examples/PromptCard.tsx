import PromptCard from '../PromptCard';

export default function PromptCardExample() {
  const mockPrompt = {
    id: '1',
    type: 'dare' as const,
    text: 'Dance with no music for one minute'
  };

  return (
    <PromptCard 
      prompt={mockPrompt}
      onNext={() => console.log('Next prompt')}
      onShare={() => console.log('Share prompt')}
      onBack={() => console.log('Back to selection')}
    />
  );
}
