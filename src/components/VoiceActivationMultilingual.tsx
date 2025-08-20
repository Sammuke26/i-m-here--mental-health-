import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Mic, MicOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { southAfricanLanguages } from "./LanguageSelector";

interface VoiceActivationMultilingualProps {
  selectedLanguage: string;
  className?: string;
}

export function VoiceActivationMultilingual({ selectedLanguage, className }: VoiceActivationMultilingualProps) {
  const [isListening, setIsListening] = useState(false);
  
  const selectedLang = southAfricanLanguages.find(lang => lang.code === selectedLanguage);

  const toggleListening = () => {
    setIsListening(!isListening);
    console.log(isListening ? "Stopped listening" : `Started listening in ${selectedLang?.name}`);
  };

  const getActivationPhrase = (languageCode: string): string => {
    const phrases: Record<string, string> = {
      en: "Hey I'm Here",
      af: "Hei Ek is Hier", 
      zu: "Hei Ngikhalahla",
      xh: "Heyi Ndikhongolose",
      st: "Hei Ke Mona",
      tn: "Hei Ke Mo",
      ss: "Hei Ngikhalahla",
      nr: "Hei Ngikhongolose", 
      nso: "Hei Ke Mo",
      ve: "Hei Ndi Hone",
      ts: "Hei Ndzi Kona"
    };
    
    return phrases[languageCode] || phrases.en;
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
          {isListening ? 
            (selectedLanguage === 'en' ? "Listening..." : 
             selectedLanguage === 'af' ? "Luister..." : 
             selectedLanguage === 'zu' ? "Uyalalela..." : 
             selectedLanguage === 'xh' ? "Ndimamele..." : "Listening...") 
            : 
            `Say "${getActivationPhrase(selectedLanguage)}"`
          }
        </p>
        <p className="text-xs text-muted-foreground">
          {selectedLanguage === 'en' ? "Or tap to activate" :
           selectedLanguage === 'af' ? "Of tik om te aktiveer" :
           selectedLanguage === 'zu' ? "Noma thepha ukuze uvule" :
           selectedLanguage === 'xh' ? "Okanye cofa ukuze uvule" : "Or tap to activate"}
        </p>
      </div>
    </div>
  );
}