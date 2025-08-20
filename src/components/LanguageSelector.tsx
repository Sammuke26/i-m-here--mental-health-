import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Globe, Volume2 } from "lucide-react";

export const southAfricanLanguages = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "af", name: "Afrikaans", nativeName: "Afrikaans" },
  { code: "zu", name: "isiZulu", nativeName: "isiZulu" },
  { code: "xh", name: "isiXhosa", nativeName: "isiXhosa" },
  { code: "st", name: "Sesotho", nativeName: "Sesotho" },
  { code: "tn", name: "Setswana", nativeName: "Setswana" },
  { code: "ss", name: "siSwati", nativeName: "siSwati" },
  { code: "nr", name: "isiNdebele", nativeName: "isiNdebele" },
  { code: "nso", name: "Sepedi", nativeName: "Sepedi" },
  { code: "ve", name: "Tshivenda", nativeName: "Tshivenḓa" },
  { code: "ts", name: "Xitsonga", nativeName: "Xitsonga" }
];

interface LanguageSelectorProps {
  selectedLanguage: string;
  onLanguageChange: (language: string) => void;
  className?: string;
}

export function LanguageSelector({ selectedLanguage, onLanguageChange, className }: LanguageSelectorProps) {
  const [isListening, setIsListening] = useState(false);
  
  const selectedLang = southAfricanLanguages.find(lang => lang.code === selectedLanguage);

  const handleTestVoice = () => {
    setIsListening(true);
    // This would integrate with ElevenLabs TTS
    const greeting = getGreeting(selectedLanguage);
    console.log(`Speaking in ${selectedLang?.name}: ${greeting}`);
    
    // Simulate speech
    setTimeout(() => {
      setIsListening(false);
    }, 2000);
  };

  return (
    <Card className={`bg-gradient-card shadow-card ${className}`}>
      <CardContent className="p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Globe className="h-5 w-5 text-primary" />
          <h3 className="font-semibold">Choose Your Language</h3>
        </div>
        
        <div className="space-y-4">
          <Select value={selectedLanguage} onValueChange={onLanguageChange}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select language">
                {selectedLang && (
                  <span className="flex items-center space-x-2">
                    <span>{selectedLang.nativeName}</span>
                    <span className="text-muted-foreground">({selectedLang.name})</span>
                  </span>
                )}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {southAfricanLanguages.map((language) => (
                <SelectItem key={language.code} value={language.code}>
                  <div className="flex flex-col">
                    <span className="font-medium">{language.nativeName}</span>
                    <span className="text-xs text-muted-foreground">{language.name}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Button
            variant="soft"
            size="sm"
            onClick={handleTestVoice}
            disabled={isListening}
            className="w-full flex items-center space-x-2"
          >
            <Volume2 className="h-4 w-4" />
            <span>{isListening ? "Speaking..." : "Test Voice"}</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function getGreeting(languageCode: string): string {
  const greetings: Record<string, string> = {
    en: "Hello, I'm here to support you",
    af: "Hallo, ek is hier om jou te ondersteun",
    zu: "Sawubona, ngilapha ukukusekela",
    xh: "Molo, ndilapha ukukuxhasa",
    st: "Dumela, ke mona ho o tshehehetsa",
    tn: "Dumela, ke mona go go thusa",
    ss: "Sawubona, ngikhalahla ukukwesekela",
    nr: "Lotjhani, ngikhongolose ukukusekela",
    nso: "Thobela, ke mo go go thekga",
    ve: "Aa, ndi hone u ni thusa",
    ts: "Avuxeni, ndzi kona ku mi seketela"
  };
  
  return greetings[languageCode] || greetings.en;
}