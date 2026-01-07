import React, { useState, useEffect, useRef } from "react";
import { Mic, MicOff, Volume2, VolumeX, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

type Language = "en-US" | "hi-IN" | "kn-IN";

interface VoiceAgentProps {
  onTranscript: (text: string) => void;
}

export function VoiceAgent({ onTranscript }: VoiceAgentProps) {
  const [isListening, setIsListening] = useState(false);
  const [language, setLanguage] = useState<Language>("en-US");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const { toast } = useToast();
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        onTranscript(transcript);
        setIsListening(false);
        speakResponse(transcript);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
        toast({
          title: "Voice Error",
          description: "Could not hear you clearly. Please try again.",
          variant: "destructive",
        });
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, [language]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      if (recognitionRef.current) {
        recognitionRef.current.lang = language;
        recognitionRef.current.start();
        setIsListening(true);
        toast({
          title: "Listening...",
          description: `Speak now in ${language === "en-US" ? "English" : language === "hi-IN" ? "Hindi" : "Kannada"}`,
        });
      } else {
        toast({
          title: "Not Supported",
          description: "Voice recognition is not supported in this browser.",
          variant: "destructive",
        });
      }
    }
  };

  const speakResponse = (text: string) => {
    if (!window.speechSynthesis) return;

    // Stop any current speaking
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance();
    
    // Mocking a response based on keywords
    let responseText = "";
    const lowerText = text.toLowerCase();
    
    if (language === "en-US") {
      responseText = "Analyzing those ingredients for you now. Please wait a moment.";
    } else if (language === "hi-IN") {
      responseText = "मैं अभी उन सामग्रियों का विश्लेषण कर रहा हूँ। कृपया प्रतीक्षा करें।";
    } else if (language === "kn-IN") {
      responseText = "ನಾನು ಈಗ ಆ ಪದಾರ್ಥಗಳನ್ನು ವಿಶ್ಲೇಷಿಸುತ್ತಿದ್ದೇನೆ. ದಯವಿಟ್ಟು ಕ್ಷಣ ನಿರೀಕ್ಷಿಸಿ.";
    }

    utterance.text = responseText;
    utterance.lang = language;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    
    window.speechSynthesis.speak(utterance);
  };

  return (
    <Card className="bg-white/10 backdrop-blur-md border-white/20 shadow-xl overflow-hidden rounded-2xl">
      <CardContent className="p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-full ${isListening ? 'bg-red-500 animate-pulse' : 'bg-white/20'}`}>
            {isListening ? <Mic className="w-5 h-5 text-white" /> : <MicOff className="w-5 h-5 text-white/60" />}
          </div>
          <div>
            <p className="text-xs font-bold text-white/60 uppercase tracking-widest">Voice Assistant</p>
            <p className="text-sm font-medium text-white">
              {isListening ? "Listening..." : isSpeaking ? "Speaking..." : "Tap to Speak"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Select value={language} onValueChange={(val: Language) => setLanguage(val)}>
            <SelectTrigger className="w-[110px] h-9 bg-white/10 border-white/20 text-white rounded-full text-xs">
              <Globe className="w-3 h-3 mr-2" />
              <SelectValue placeholder="Language" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en-US">English</SelectItem>
              <SelectItem value="hi-IN">हिन्दी (Hindi)</SelectItem>
              <SelectItem value="kn-IN">ಕನ್ನಡ (Kannada)</SelectItem>
            </SelectContent>
          </Select>

          <Button 
            onClick={toggleListening}
            variant="ghost"
            size="icon"
            className={`rounded-full transition-all ${isListening ? 'bg-red-500 hover:bg-red-600 text-white' : 'hover:bg-white/20 text-white'}`}
          >
            {isListening ? <Mic className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
