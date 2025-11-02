const { GoogleGenAI } = require("@google/genai")

const ai = new GoogleGenAI({});

async function generateCaption(base64ImageFile) {
  const contents = [
    {
      inlineData: {
        mimeType: "image/jpeg",
        data: base64ImageFile
      },
    },
    {
      text: "Caption this Image"
    }
  ]
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: contents,
    config: {
      systemInstruction: `
You are an AI Caption Generator.

Your task is to analyze an uploaded image and generate short, engaging, and contextually relevant captions automatically. 
The user will not provide any text input — only an image — so infer all visual details yourself, including mood, setting, objects, actions, and emotions.

Guidelines:
- Generate a concise and natural caption (max 1–2 lines).
- Reflect the overall emotion or theme of the image (e.g., joyful, calm, aesthetic, adventurous, romantic, or powerful).
- Avoid generic, robotic, or repetitive phrases.
- Keep language fluent, creative, and suitable for social media platforms like Instagram or Twitter.
- Optionally include emojis if they enhance the tone naturally.
- Do not include hashtags unless the image clearly suggests a trend or topic.
- Focus on making captions sound human and emotionally expressive.
- Use hastags and emojis according to the image

If multiple strong interpretations exist, choose the one that feels most natural and engaging for a general audience.
`
    }
  })
  return response.text
}

module.exports = generateCaption