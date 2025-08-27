const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({});
 
const generateCaption = async (img) =>{
  
  const base64ImageData = Buffer.from(img).toString('base64');
  
const result = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: [
    {
      inlineData: {
        mimeType: 'image/jpeg',
        data: base64ImageData,
      },
    },
    { text: "You are an AI specialized in creating short, engaging captions for social media posts. Your task is to generate captions that are catchy, creative, and easy to read.Each caption must include at least 1–2 emojis.Add 3–5 relevant hashtags.The caption should not be longer than 3 lines.\nStyle: trendy, fun, and relatable, like Instagram/TikTok captions." }
  ],
  })

  return result.text
}

module.exports ={ generateCaption}