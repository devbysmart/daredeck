import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, MessageCircle, Mail, Link as LinkIcon, Copy, Check } from "lucide-react";
import { SiWhatsapp, SiTelegram } from "react-icons/si";
import type { Prompt } from "@shared/schema";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface ShareModalProps {
  prompt: Prompt;
  isOpen: boolean;
  onClose: () => void;
}

export default function ShareModal({ prompt, isOpen, onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const shareText = `DareDeck ${prompt.type.toUpperCase()}: ${prompt.text}`;
  
  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'DareDeck Challenge',
          text: shareText,
        });
        toast({
          title: "Shared successfully!",
          description: "Your prompt has been shared.",
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      handleCopyLink();
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    toast({
      title: "Copied to clipboard!",
      description: "You can now paste it anywhere.",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank');
  };

  const handleTelegram = () => {
    window.open(`https://t.me/share/url?url=${encodeURIComponent(shareText)}`, '_blank');
  };

  const handleSMS = () => {
    window.open(`sms:?body=${encodeURIComponent(shareText)}`);
  };

  const handleEmail = () => {
    window.open(`mailto:?subject=DareDeck Challenge&body=${encodeURIComponent(shareText)}`);
  };

  const cardColor = prompt.type === "truth" 
    ? "bg-blue-500" 
    : "bg-primary";
    
  const badgeColor = prompt.type === "truth"
    ? "bg-blue-600 text-white"
    : "bg-primary-foreground text-primary";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            data-testid="modal-backdrop"
          />
          
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 z-50 p-4 pb-8"
          >
            <div className="w-full max-w-md mx-auto space-y-4">
              <Card className={`${cardColor} border-none shadow-2xl rounded-3xl overflow-visible p-6`}>
                <div className="space-y-3">
                  <div className="flex justify-center">
                    <Badge 
                      className={`${badgeColor} font-semibold uppercase text-xs tracking-wider px-3 py-1`}
                    >
                      {prompt.type}
                    </Badge>
                  </div>
                  <p className="text-white text-center text-base leading-relaxed" data-testid="text-share-prompt">
                    {prompt.text}
                  </p>
                </div>
              </Card>

              <Card className="bg-background/95 backdrop-blur border-border rounded-3xl p-6 shadow-xl">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-heading font-semibold">Share via</h3>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={onClose}
                      data-testid="button-close-share"
                      className="rounded-full"
                    >
                      <X className="w-5 h-5" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant="outline"
                      onClick={handleNativeShare}
                      data-testid="button-share-native"
                      className="h-20 flex-col gap-2 rounded-2xl hover-elevate active-elevate-2"
                    >
                      <MessageCircle className="w-6 h-6" />
                      <span className="text-sm font-medium">Share</span>
                    </Button>

                    <Button
                      variant="outline"
                      onClick={handleCopyLink}
                      data-testid="button-copy-link"
                      className="h-20 flex-col gap-2 rounded-2xl hover-elevate active-elevate-2"
                    >
                      {copied ? <Check className="w-6 h-6 text-green-500" /> : <Copy className="w-6 h-6" />}
                      <span className="text-sm font-medium">Copy</span>
                    </Button>

                    <Button
                      variant="outline"
                      onClick={handleWhatsApp}
                      data-testid="button-share-whatsapp"
                      className="h-20 flex-col gap-2 rounded-2xl hover-elevate active-elevate-2"
                    >
                      <SiWhatsapp className="w-6 h-6" />
                      <span className="text-sm font-medium">WhatsApp</span>
                    </Button>

                    <Button
                      variant="outline"
                      onClick={handleTelegram}
                      data-testid="button-share-telegram"
                      className="h-20 flex-col gap-2 rounded-2xl hover-elevate active-elevate-2"
                    >
                      <SiTelegram className="w-6 h-6" />
                      <span className="text-sm font-medium">Telegram</span>
                    </Button>

                    <Button
                      variant="outline"
                      onClick={handleSMS}
                      data-testid="button-share-sms"
                      className="h-20 flex-col gap-2 rounded-2xl hover-elevate active-elevate-2"
                    >
                      <MessageCircle className="w-6 h-6" />
                      <span className="text-sm font-medium">SMS</span>
                    </Button>

                    <Button
                      variant="outline"
                      onClick={handleEmail}
                      data-testid="button-share-email"
                      className="h-20 flex-col gap-2 rounded-2xl hover-elevate active-elevate-2"
                    >
                      <Mail className="w-6 h-6" />
                      <span className="text-sm font-medium">Email</span>
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
