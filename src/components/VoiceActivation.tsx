import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Mic, MicOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface VoiceActivationProps {
  className?: string;
}

export function VoiceActivation({ className }: VoiceActivationProps) {
  const [isListening, setIsListening] = useState(false);

  const toggleListening = () => {
    setIsListening(!isListening);
    // Voice activation logic would go here
    console.log(isListening ? "Stopped listening" : "Started listening");
  };

  return (
    <div className={cn("flex flex-col items-center space-y-4", className)}>
      <Button
        onClick={toggleListening}
        variant="hero"
        size="lg"
        className={cn(
          "w-20 h-20 rounded-full transition-all duration-500",
          isListening && "animate-pulse shadow-lg"
        )}
      >
        {isListening ? (
          <MicOff className="h-8 w-8" />
        ) : (
          <Mic className="h-8 w-8" />
        )}
      </Button>
      
      <div className="text-center">
        <p className="text-sm text-muted-foreground mb-1">
          {isListening ? "Listening..." : "Say \"Hey I'm Here\""}
        </p>
        <p className="text-xs text-muted-foreground">
          Or tap to activate
        </p>
      </div>
    </div>
  );
}