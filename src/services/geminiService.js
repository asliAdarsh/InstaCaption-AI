import { GoogleGenerativeAI } from '@google/generative-ai';

const CAPTION_PROMPT = `You are an expert visual analyst and creative writer. Analyze the provided image thoroughly and produce a rich, multi-sentence caption.

Your response must follow this EXACT JSON format (no markdown, no code fences):
{
  "title": "A concise 5-10 word headline for the image",
  "caption": "A detailed 3-5 sentence description covering: what is happening, who or what is present, the mood/atmosphere, notable colors or lighting, and any contextual or cultural significance.",
  "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
  "mood": "One word describing the overall mood (e.g., Serene, Vibrant, Melancholic)",
  "details": {
    "subjects": "Main subjects detected",
    "setting": "Where this appears to take place",
    "style": "Photography style or artistic style (if applicable)"
  }
}

Be specific, insightful, and avoid generic phrases. If the image contains text, include it verbatim in the caption.`;

/**
 * Generates a detailed caption for the given image using Gemini.
 *
 * @param {string} base64Data  - Base64-encoded image data (no data URI prefix)
 * @param {string} mimeType    - MIME type of the image (e.g. "image/jpeg")
 * @returns {Promise<object>}  - Parsed caption object
 * @throws {Error}             - If API key is missing or request fails
 */
export async function generateCaptionWithGemini(base64Data, mimeType) {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
        throw new Error(
            'Missing Gemini API key. Please set VITE_GEMINI_API_KEY in your .env file. ' +
            'Get a free key at https://aistudio.google.com/app/apikey'
        );
    }

    const modelName = import.meta.env.VITE_GEMINI_MODEL || 'gemini-1.5-flash';

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: modelName });

    const imagePart = {
        inlineData: {
            data: base64Data,
            mimeType: mimeType,
        },
    };

    const result = await model.generateContent([CAPTION_PROMPT, imagePart]);
    const response = await result.response;
    const text = response.text();

    try {
        const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        return JSON.parse(cleaned);
    } catch {
        console.warn('Gemini response was not valid JSON, falling back to raw text.');
        return {
            title: 'Image Analysis',
            caption: text,
            tags: [],
            mood: 'Unknown',
            details: { subjects: 'N/A', setting: 'N/A', style: 'N/A' },
        };
    }
}
