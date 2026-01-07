
export interface AnalysisResult {
  friendlyAdvice: string;
  guidance: string;
}

const INGREDIENT_KNOWLEDGE: Record<string, { impact: string, simpleTerm: string, clean: boolean }> = {
  "sugar": { 
    simpleTerm: "sweetener",
    impact: "It's a quick source of energy, but having too much can sometimes lead to little energy crashes later in the day.",
    clean: false 
  },
  "palm oil": { 
    simpleTerm: "vegetable oil",
    impact: "It helps things stay fresh longer, but it's a bit heavy on the heart if we have it every day.",
    clean: false 
  },
  "whole oats": { 
    simpleTerm: "healthy grains",
    impact: "These are wonderful for giving you steady energy and keeping your tummy happy.",
    clean: true 
  },
  "almonds": { 
    simpleTerm: "nuts",
    impact: "They provide great healthy fats and protein that help you feel strong.",
    clean: true 
  },
  "egg whites": { 
    simpleTerm: "protein",
    impact: "This is a clean way to get the protein your body needs to repair itself.",
    clean: true 
  },
  "red 40": { 
    simpleTerm: "artificial color",
    impact: "It makes things look bright, but our bodies don't really need it, and some people find it makes them feel a bit restless.",
    clean: false 
  },
  "high fructose corn syrup": { 
    simpleTerm: "concentrated syrup",
    impact: "It's very sweet, but it can be a little confusing for our body's natural hunger signals if we have it often.",
    clean: false 
  },
  "sodium phosphate": { 
    simpleTerm: "texture salt",
    impact: "It keeps the texture nice, but it's best to keep an eye on it as too much can be a lot for our kidneys to process over time.",
    clean: false 
  },
  "dates": { 
    simpleTerm: "natural fruit sweetener",
    impact: "These are a lovely way to add sweetness while still getting good fiber and minerals.",
    clean: true 
  },
  "kale": { 
    simpleTerm: "leafy green",
    impact: "It's packed with vitamins that help your body stay resilient and healthy.",
    clean: true 
  }
};

export async function analyzeIngredients(text: string): Promise<AnalysisResult> {
  await new Promise(resolve => setTimeout(resolve, 1500));
  const lowerText = text.toLowerCase();
  
  const adviceParts: string[] = [];
  let cleanPoints = 0;
  let processedPoints = 0;

  Object.entries(INGREDIENT_KNOWLEDGE).forEach(([ing, info]) => {
    if (lowerText.includes(ing)) {
      if (!info.clean) {
        adviceParts.push(info.impact);
        processedPoints++;
      } else {
        cleanPoints++;
      }
    }
  });

  // Building the friendly advice
  let friendlyAdvice = "Thanks for sharing this with me. Let me explain what's inside in a simple way.\n\n";
  
  if (adviceParts.length > 0) {
    friendlyAdvice += adviceParts.join(" ") + "\n\n";
  } else if (cleanPoints > 0) {
    friendlyAdvice += "Everything here looks really wholesome and kind to your body.\n\n";
  } else {
    friendlyAdvice += "It looks like a fairly standard mix of ingredients. Nothing to worry about, just good to be mindful of how it makes you feel.\n\n";
  }

  friendlyAdvice += "Remember, having something like this occasionally is perfectly okay. It's all about finding a gentle balance that works for you.";

  // Dynamic Guidance (The Verdict)
  let guidance = "";
  if (cleanPoints > processedPoints) {
    guidance = "This looks like a really nurturing choice for your body. Enjoy it!";
  } else if (processedPoints > 0 && cleanPoints === 0) {
    guidance = "This one is a bit more processed, so maybe keep it as a special treat once in a while.";
  } else {
    guidance = "This is a nice middle-ground option. Enjoying it sometimes is a great way to stay balanced.";
  }

  return {
    friendlyAdvice,
    guidance
  };
}
