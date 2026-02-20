const CAPTION_PROMPT = `Analyze this image in detail. Provide:
1. A concise title (5-10 words)
2. A rich description (3-4 sentences) covering subjects, setting, mood, colors, and context.
3. Five relevant tags.
4. Overall mood in one word.

You MUST respond with ONLY valid JSON — no markdown, no code fences, no extra text:
{
  "title": "...",
  "caption": "...",
  "tags": ["...", "...", "...", "...", "..."],
  "mood": "...",
  "details": {
    "subjects": "...",
    "setting": "...",
    "style": "..."
  }
}`;

/**
 * Generates a caption for the given image using LM Studio (Gemma 3 4B).
 * Uses the OpenAI-compatible /v1/chat/completions endpoint via Vite proxy.
 *
 * @param {string} base64Data  - Base64-encoded image data
 * @param {string} mimeType    - MIME type e.g. "image/jpeg"
 * @returns {Promise<object>}  - Parsed caption object
 * @throws {Error}             - If LM Studio is unreachable or request fails
 */
export async function generateCaptionWithLocalModel(base64Data, mimeType) {
    const modelName = import.meta.env.VITE_LOCAL_MODEL_NAME;


    const apiUrl = '/api/lmstudio/v1/chat/completions';

    const requestBody = {
        model: modelName,
        messages: [
            {
                role: 'user',
                content: [
                    {
                        type: 'text',
                        text: CAPTION_PROMPT,
                    },
                    {
                        type: 'image_url',
                        image_url: {
                            url: `data:${mimeType};base64,${base64Data}`,
                        },
                    },
                ],
            },
        ],
        temperature: 0.3,   
        max_tokens: 800,
        stream: false,
    };

    let rawResponse;
    try {
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(requestBody),
        });

        if (!response.ok) {
            const errText = await response.text().catch(() => response.statusText);
            throw new Error(`LM Studio returned HTTP ${response.status}: ${errText}`);
        }

        rawResponse = await response.json();
    } catch (networkError) {
        if (networkError.message.includes('fetch') || networkError.message.includes('Failed to fetch')) {
            throw new Error(
                'Could not reach LM Studio. ' +
                'Make sure LM Studio is open and the local server is started ' +
                '(Local Server tab → Start Server). ' +
                `Original error: ${networkError.message}`
            );
        }
        throw networkError;
    }

    const text = rawResponse?.choices?.[0]?.message?.content || '';

    if (!text) {
        throw new Error(
            'LM Studio returned an empty response. ' +
            'Make sure a vision-capable model (e.g. Gemma 3 4B) is loaded in the server.'
        );
    }

    try {
        const cleaned = text
            .replace(/```json\n?/gi, '')
            .replace(/```\n?/g, '')
            .trim();

        const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
        if (!jsonMatch) throw new Error('No JSON object found in response.');

        return JSON.parse(jsonMatch[0]);
    } catch {
        console.warn('[localModelService] Could not parse JSON, returning raw text.');
        return {
            title: 'Image Analysis',
            caption: text || 'Caption generation succeeded but produced no structured output.',
            tags: [],
            mood: 'Unknown',
            details: { subjects: 'N/A', setting: 'N/A', style: 'N/A' },
        };
    }
}
