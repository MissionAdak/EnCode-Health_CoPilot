import React, { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, AlertTriangle, HelpCircle, CheckCircle2, ArrowRight, Loader2, Sparkles, Utensils, Search, Heart, ShieldCheck, X, Camera, Image as ImageIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { analyzeIngredients, type AnalysisResult } from "@/lib/mock-analyzer";
import { VoiceAgent } from "@/components/voice-agent";
import foodHero from "@assets/WhatsApp_Image_2025-12-28_at_4.57.59_PM_(1)_1766921575606.jpeg";
import healthHero from "@assets/WhatsApp_Image_2025-12-28_at_4.57.59_PM_1766921575608.jpeg";

const formSchema = z.object({
  ingredients: z.string().min(3, "Please enter at least a few ingredients"),
});

export default function Home() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"how-it-works" | "resources" | "signin" | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ingredients: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsAnalyzing(true);
    setResult(null);
    try {
      const analysis = await analyzeIngredients(values.ingredients);
      setResult(analysis);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  }

  const handleNavClick = (type: "how-it-works" | "resources" | "signin") => {
    setModalType(type);
    setIsModalOpen(true);
  };

  const handleVoiceTranscript = (text: string) => {
    form.setValue("ingredients", text);
    form.handleSubmit(onSubmit)();
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setIsUploading(true);
      toast({
        title: "Scanning Label...",
        description: "Extracting ingredients from the image. Please wait.",
      });
      
      // Simulate OCR delay
      setTimeout(() => {
        setIsUploading(false);
        const mockExtractedText = "Enriched flour, sugar, palm oil, high fructose corn syrup, red 40, artificial flavors, sodium phosphate.";
        form.setValue("ingredients", mockExtractedText, { shouldDirty: true });
        toast({
          title: "Scan Complete",
          description: "Ingredients extracted successfully.",
        });
        form.handleSubmit(onSubmit)();
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#008080] font-sans selection:bg-accent/30 flex flex-col items-center relative overflow-x-hidden">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent rounded-full blur-[120px]" />
      </div>

      <main className="container max-w-6xl px-4 py-8 md:py-16 relative z-10 flex flex-col gap-12">
        {/* Navigation / Header */}
        <div className="flex flex-col md:flex-row justify-between items-center w-full gap-6">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.reload()}>
            <div className="bg-white p-2 rounded-xl shadow-lg shadow-black/10">
              <Utensils className="w-6 h-6 text-[#008080]" />
            </div>
            <span className="text-2xl font-heading font-bold text-white tracking-tight">EDBalance</span>
          </div>

          {/* Voice Agent Integrated into Header area for accessibility */}
          <div className="w-full md:w-auto">
            <VoiceAgent onTranscript={handleVoiceTranscript} />
          </div>

          <div className="hidden md:flex items-center gap-6 text-white/80 font-medium">
            <span 
              className="cursor-pointer hover:text-white transition-colors"
              onClick={() => handleNavClick("how-it-works")}
            >
              How it works
            </span>
            <span 
              className="cursor-pointer hover:text-white transition-colors"
              onClick={() => handleNavClick("resources")}
            >
              Resources
            </span>
            <Button 
              variant="outline" 
              className="border-white/20 text-white hover:bg-white hover:text-[#008080] rounded-full"
              onClick={() => handleNavClick("signin")}
            >
              Sign In
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side: Content & Action */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-heading font-black text-white leading-[1.1] drop-shadow-sm">
                HOW TO READ <br />
                <span className="text-accent underline decoration-white/30">FOOD LABELS</span> <br />
                <span className="text-4xl md:text-5xl font-light opacity-90">WITHOUT BEING TRICKED</span>
              </h1>
              <p className="text-xl text-white/90 max-w-lg leading-relaxed font-medium">
                Unmask hidden sugars, deceptive serving sizes, and complex additives. We think on your behalf so you can decide with confidence.
              </p>
            </div>

            <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-xl overflow-hidden ring-4 ring-white/10 rounded-3xl">
              <CardContent className="p-6 md:p-8 space-y-6">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3 text-[#008080] font-bold">
                    <Search className="w-5 h-5" />
                    <span>START YOUR ANALYSIS</span>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      ref={fileInputRef}
                      onChange={handleFileUpload}
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-full border-[#008080]/20 text-[#008080] hover:bg-[#008080]/10"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploading}
                    >
                      {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Camera className="w-4 h-4 mr-2" />}
                      Scan Label
                    </Button>
                  </div>
                </div>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="ingredients"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <div className="relative">
                              <Textarea
                                placeholder="Paste ingredients list here or upload an image..."
                                className="min-h-[140px] resize-none border-2 border-[#008080]/10 bg-white text-lg p-4 rounded-2xl focus:border-[#008080] focus:ring-0 transition-all text-slate-800"
                                {...field}
                              />
                              {isUploading && (
                                <div className="absolute inset-0 bg-white/60 backdrop-blur-sm rounded-2xl flex items-center justify-center z-20">
                                  <div className="flex flex-col items-center gap-3 text-[#008080]">
                                    <ImageIcon className="w-10 h-10 animate-bounce" />
                                    <span className="font-bold">Reading labels...</span>
                                  </div>
                                </div>
                              )}
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <Button 
                      type="submit" 
                      size="lg" 
                      disabled={isAnalyzing || isUploading}
                      className="w-full h-16 rounded-2xl bg-[#008080] hover:bg-[#006666] text-white text-xl font-bold shadow-xl shadow-[#008080]/20 transition-all active:scale-[0.98]"
                    >
                      {isAnalyzing ? (
                        <>
                          <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                          Decoding...
                        </>
                      ) : (
                        <>
                          REVEAL THE TRUTH <ArrowRight className="ml-3 h-6 w-6" />
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>

            <div className="flex gap-4 pt-4">
              <div 
                className="flex items-center gap-2 text-white/80 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm cursor-pointer hover:bg-white/20 transition-all"
                onClick={() => toast({ title: "Health-First Approach", description: "Our algorithms prioritize nutritional density and ingredient transparency above all else." })}
              >
                <Heart className="w-4 h-4 fill-accent text-accent" />
                <span className="text-sm font-bold">Health-First</span>
              </div>
              <div 
                className="flex items-center gap-2 text-white/80 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm cursor-pointer hover:bg-white/20 transition-all"
                onClick={() => toast({ title: "Honesty Guarantee", description: "We use independent scientific research to identify additives and their known health impacts." })}
              >
                <ShieldCheck className="w-4 h-4 text-white" />
                <span className="text-sm font-bold">100% Honest</span>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Visual Hero */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl ring-8 ring-white/10 group cursor-help">
              <img src={foodHero} alt="How to read food labels" className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <p className="text-white text-2xl font-bold leading-tight italic">
                  "The most dangerous ingredients are the ones you can't pronounce."
                </p>
              </div>
            </div>
            
            {/* Decorative Floating Element */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 z-20 w-48 h-48 rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white/20 rotate-6 cursor-pointer hover:rotate-0 transition-transform duration-500"
              onClick={() => toast({ title: "Balance Achieved", description: "EDBalance helps you find the middle ground between restrictive dieting and unhealthy habits." })}
            >
              <img src={healthHero} alt="Health balance" className="w-full h-full object-cover" />
            </motion.div>
          </motion.div>
        </div>

        {/* Results Section */}
        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-4xl mx-auto"
            >
              <Card className="border-0 shadow-2xl bg-white rounded-[3rem] overflow-hidden">
                <CardContent className="p-8 md:p-12 space-y-12">
                  <div className="text-center space-y-2">
                    <h2 className="text-4xl font-black text-[#008080]">A GENTLE LOOK INSIDE</h2>
                    <div className="h-1.5 w-24 bg-accent mx-auto rounded-full" />
                  </div>

                  <div className="max-w-2xl mx-auto space-y-8">
                    <div className="bg-[#008080]/5 p-8 rounded-[2.5rem] border border-[#008080]/10">
                      <p className="text-slate-700 text-xl leading-relaxed whitespace-pre-wrap font-medium">
                        {result.friendlyAdvice}
                      </p>
                    </div>

                    <div className="bg-secondary p-8 rounded-[2.5rem] flex flex-col md:flex-row gap-8 items-center text-center md:text-left shadow-sm">
                      <div className="w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center text-[#008080] shrink-0">
                        <Heart className="w-10 h-10 fill-accent text-accent" />
                      </div>
                      <div className="space-y-2">
                        <span className="text-[#008080] font-black text-xs uppercase tracking-[0.2em]">Our Thought</span>
                        <p className="text-2xl font-bold text-slate-900 leading-tight">
                          {result.guidance}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mt-auto py-12 text-white/40 text-sm font-medium">
        © 2025 EDBalance • Your Intelligent Health Co-Pilot
      </footer>

      {/* Info Modals */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[425px] rounded-[2rem] border-0 shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black text-[#008080]">
              {modalType === "how-it-works" && "How It Works"}
              {modalType === "resources" && "Learning Resources"}
              {modalType === "signin" && "Join the Community"}
            </DialogTitle>
            <DialogDescription className="text-slate-600 text-lg">
              {modalType === "how-it-works" && "We use AI to cross-reference ingredient lists with a database of verified nutritional research. No data dumping, just clarity."}
              {modalType === "resources" && "Explore our library of guides on identifying 'hidden' additives and understanding the psychology of food marketing."}
              {modalType === "signin" && "Create an account to save your favorite analyses, compare products, and receive weekly health insights."}
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end pt-4">
            <Button 
              className="bg-[#008080] hover:bg-[#006666] rounded-xl px-8"
              onClick={() => {
                setIsModalOpen(false);
                toast({ title: "Feature coming soon!", description: "We're currently in prototype mode. Stay tuned!" });
              }}
            >
              Explore More
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
