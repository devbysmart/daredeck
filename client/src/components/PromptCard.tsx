import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Share2, ArrowRight, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import type { Prompt } from "@shared/schema";

interface PromptCardProps {
  prompt: Prompt;
  onNext: () => void;
  onShare: () => void;
  onBack: () => void;
}

export default function PromptCard({ prompt, onNext, onShare, onBack }: PromptCardProps) {
  const [isFlipping, setIsFlipping] = useState(false);

  const handleNext = () => {
    setIsFlipping(true);
    setTimeout(() => {
      onNext();
      setIsFlipping(false);
    }, 150);
  };

  const cardColor = prompt.type === "truth" 
    ? "bg-blue-500" 
    : "bg-primary";
    
  const badgeColor = prompt.type === "truth"
    ? "bg-blue-600 text-white"
    : "bg-primary-foreground text-primary";

  return (
    <div className="min-h-screen flex flex-col items-center justify-between p-6 bg-gradient-to-br from-primary/10 via-background to-primary/5">
      <div className="w-full max-w-md pt-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          data-testid="button-back"
          className="gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
      </div>

      <motion.div
        key={prompt.id}
        initial={{ opacity: 0, rotateY: -15 }}
        animate={{ opacity: isFlipping ? 0 : 1, rotateY: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="w-full max-w-md flex-1 flex items-center justify-center"
      >
        <Card className={`w-full ${cardColor} border-none shadow-2xl rounded-3xl overflow-visible`}>
          <CardHeader className="pb-4">
            <div className="flex justify-center">
              <Badge 
                className={`${badgeColor} font-semibold uppercase text-xs tracking-wider px-4 py-1`}
                data-testid={`badge-${prompt.type}`}
              >
                {prompt.type}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="px-8 py-12">
            <p 
              className="text-white text-center text-xl md:text-2xl font-medium leading-relaxed"
              data-testid="text-prompt"
            >
              {prompt.text}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      <div className="w-full max-w-md space-y-3 pb-6">
        <Button
          size="lg"
          variant="default"
          onClick={handleNext}
          data-testid="button-next"
          className="w-full h-14 text-lg font-semibold rounded-2xl shadow-lg gap-2"
        >
          Next Prompt
          <ArrowRight className="w-5 h-5" />
        </Button>
        
        <Button
          size="lg"
          variant="outline"
          onClick={onShare}
          data-testid="button-share"
          className="w-full h-14 text-lg font-semibold rounded-2xl gap-2 bg-background/95 backdrop-blur"
        >
          <Share2 className="w-5 h-5" />
          Share
        </Button>
      </div>
    </div>
  );
}
