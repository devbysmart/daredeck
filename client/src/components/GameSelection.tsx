import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

interface GameSelectionProps {
  onSelectTruth: () => void;
  onSelectDare: () => void;
}

export default function GameSelection({ onSelectTruth, onSelectDare }: GameSelectionProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-primary/10 via-background to-primary/5">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-3">
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-heading font-bold text-foreground tracking-wide uppercase">
              DareDeck
            </h1>
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <p className="text-muted-foreground text-lg">
            Choose your challenge
          </p>
        </div>

        <div className="space-y-4">
          <Button
            size="lg"
            variant="default"
            onClick={onSelectTruth}
            data-testid="button-select-truth"
            className="w-full h-32 text-2xl font-heading font-bold rounded-3xl shadow-2xl bg-blue-500 hover:bg-blue-500 border-2 border-blue-600"
          >
            TRUTH
          </Button>

          <Button
            size="lg"
            variant="default"
            onClick={onSelectDare}
            data-testid="button-select-dare"
            className="w-full h-32 text-2xl font-heading font-bold rounded-3xl shadow-2xl bg-primary hover:bg-primary border-2 border-primary-border"
          >
            DARE
          </Button>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Tap a button to get started
        </p>
      </div>
    </div>
  );
}
