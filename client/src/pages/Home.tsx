import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import GameSelection from "@/components/GameSelection";
import PromptCard from "@/components/PromptCard";
import ShareModal from "@/components/ShareModal";
import type { Prompt, PromptType } from "@shared/schema";

type Screen = "selection" | "prompt";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("selection");
  const [selectedType, setSelectedType] = useState<PromptType | null>(null);
  const [isShareOpen, setIsShareOpen] = useState(false);

  const { data: prompt, refetch, isLoading } = useQuery<Prompt>({
    queryKey: ["/api/prompts/random", selectedType],
    enabled: selectedType !== null,
  });

  const handleSelectType = (type: PromptType) => {
    setSelectedType(type);
    setScreen("prompt");
  };

  const handleNext = () => {
    refetch();
  };

  const handleBack = () => {
    setScreen("selection");
    setSelectedType(null);
  };

  const handleShare = () => {
    setIsShareOpen(true);
  };

  if (screen === "selection") {
    return (
      <GameSelection
        onSelectTruth={() => handleSelectType("truth")}
        onSelectDare={() => handleSelectType("dare")}
      />
    );
  }

  if (isLoading || !prompt) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-primary/5">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading prompt...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <PromptCard
        prompt={prompt}
        onNext={handleNext}
        onShare={handleShare}
        onBack={handleBack}
      />
      <ShareModal
        prompt={prompt}
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
      />
    </>
  );
}
