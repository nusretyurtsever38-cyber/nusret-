import { GoogleGenAI, Type, Schema } from "@google/genai";
import { CharacterProfile } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const CINEMATIC_THEMES = [
  "Marvel Superhero (MCU Style)",
  "The Matrix (Cyberpunk/Leather Coat)",
  "Hogwarts Student (Harry Potter Wizard)",
  "Cyberpunk 2077 Edgerunner",
  "Anime Protagonist (Shonen Style)",
  "Pixar 3D Character",
  "Jedi Knight (Star Wars)",
  "Medieval High Lord/Lady (Game of Thrones)",
  "GTA Loading Screen Art",
  "Barbie/Ken Doll (Plastic Life)",
  "Viking Warrior (Valhalla)",
  "Zombie Apocalypse Survivor",
  "Space Marine (Sci-Fi Armor)",
  "Formula 1 Driver"
];

const ART_THEMES = [
  "Vincent van Gogh's Starry Night Style",
  "Leonardo da Vinci's Renaissance Portrait",
  "Pablo Picasso's Cubism",
  "Ottoman Miniature Painting (Nakkash)",
  "Andy Warhol's Pop Art",
  "Salvador Dali's Surrealism",
  "Johannes Vermeer's Girl with a Pearl Earring Style",
  "Frida Kahlo's Floral Portrait Style",
  "Edvard Munch's The Scream Style",
  "Claude Monet's Impressionism",
  "Ancient Egyptian Hieroglyph Wall Art",
  "Ukiyo-e Japanese Woodblock Print"
];

const profileSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    name: {
      type: Type.STRING,
      description: "A cool, creative name fitting the theme. If cinematic, a hero name. If art, a title for the masterpiece including the user's name.",
    },
    title: {
      type: Type.STRING,
      description: "A grandiose title or the name of the artwork.",
    },
    description: {
      type: Type.STRING,
      description: "A creative biography or museum plaque description. Turkish language.",
    },
    stats: {
      type: Type.OBJECT,
      properties: {
        strength: { type: Type.INTEGER, description: "Rating 0-100." },
        intelligence: { type: Type.INTEGER, description: "Rating 0-100." },
        charisma: { type: Type.INTEGER, description: "Rating 0-100." },
        luck: { type: Type.INTEGER, description: "Rating 0-100." },
      },
      required: ["strength", "intelligence", "charisma", "luck"],
    },
    specialAbility: {
      type: Type.STRING,
      description: "A superpower or a special artistic trait.",
    },
    theme: {
      type: Type.STRING,
      description: "The name of the theme used.",
    },
  },
  required: ["name", "title", "description", "stats", "specialAbility", "theme"],
};

export const generateCharacterProfile = async (base64Image: string, userName: string, category: 'cinematic' | 'art'): Promise<{ profile: CharacterProfile, generatedImage: string }> => {
  try {
    // 1. Pick a Random Theme based on Category
    const themeList = category === 'art' ? ART_THEMES : CINEMATIC_THEMES;
    const selectedTheme = themeList[Math.floor(Math.random() * themeList.length)];
    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, "");

    // 2. Define Prompts based on Category
    let imagePrompt = "";
    let textSystemInstruction = "";

    if (category === 'art') {
      imagePrompt = `Transform the person in this image into a subject of a famous artwork in the style of ${selectedTheme}. 
      Keep facial features recognizable but apply the artistic technique, brush strokes, texture, and color palette of ${selectedTheme}. 
      Create a high-quality, artistic masterpiece suitable for a museum frame.`;
      
      textSystemInstruction = `Create a fictional, funny, and creative museum plaque or profile for a student named "${userName}" who has been painted in the style of "${selectedTheme}".
      
      Theme: ${selectedTheme}
      User's Real Name: ${userName}
      Category: Art Masterpiece
      
      Instructions:
      1. The 'name' should be the title of the artwork (e.g., "The Scream of Ahmet" or "Portrait of Lady Ayşe").
      2. The 'description' should read like a funny art critic's analysis or a museum description in TURKISH.
      3. Assign stats suitable for an artwork. IMPORTANT: For 'Art' category, ALL STAT VALUES MUST BE BETWEEN 50 and 100. Do not give low scores.
         - Interpret 'strength' as 'Harmony' (Ahenk)
         - Interpret 'intelligence' as 'Creativity' (Yaratıcılık)
         - Interpret 'charisma' as 'Emotion/Aesthetics' (Duygu)
         - Interpret 'luck' as 'Technique' (Teknik)
      4. The 'specialAbility' should be a poetic description of the painting's unique aura or technique (e.g., "Hypnotic Gaze", "Timeless Brushstrokes").
      `;
    } else {
      imagePrompt = `Transform the person in this image into a ${selectedTheme} character. 
      Maintain the person's gender, approximate age, and hair color, but completely change their clothing, background, and art style to match the ${selectedTheme} universe.
      High quality, cinematic, detailed, movie poster style.`;

      textSystemInstruction = `Create a fictional, funny, and epic RPG character profile for a student named "${userName}" who has been transformed into a character from the "${selectedTheme}" universe.
      
      Theme: ${selectedTheme}
      User's Real Name: ${userName}
      Category: Cinematic Universe
      
      Instructions:
      1. The 'name' MUST be a variation of "${userName}" that fits the theme (e.g., 'Iron Ahmet' or 'Agent A.H.M.E.T.').
      2. The output MUST be in TURKISH. 
      3. Make it sound cool, epic and slightly humorous.
      4. Stats should be traditional RPG values (0-100).
      `;
    }

    // 3. Generate the Image Transformation
    const imageResponse = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: cleanBase64,
            },
          },
          { text: imagePrompt },
        ],
      },
    });

    let generatedImage = base64Image;
    let imageFound = false;

    if (imageResponse.candidates?.[0]?.content?.parts) {
      for (const part of imageResponse.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          generatedImage = `data:image/png;base64,${part.inlineData.data}`;
          imageFound = true;
          break;
        }
      }
    }

    if (!imageFound) {
      console.warn("No image generated by Gemini, using original.");
    }

    // 4. Generate the Text Profile
    const textResponse = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [{ text: textSystemInstruction }],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: profileSchema,
        temperature: 0.85,
      },
    });

    if (!textResponse.text) {
      throw new Error("No text response from Gemini");
    }

    const profile = JSON.parse(textResponse.text) as CharacterProfile;
    profile.theme = selectedTheme;

    return { profile, generatedImage };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};