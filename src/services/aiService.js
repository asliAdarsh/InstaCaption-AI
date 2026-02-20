import { generateCaptionWithGemini } from './geminiService';
import { generateCaptionWithLocalModel } from './localModelService';

const PROVIDERS = {
    GEMINI: 'gemini',
    LOCAL: 'local',
};

/**
 * Convert a File object to a base64 string and extract its MIME type.
 *
 * @param {File} file
 * @returns {Promise<{ base64: string, mimeType: string }>}
 */
export function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const dataUrl = reader.result;
            const [meta, base64] = dataUrl.split(',');
            const mimeType = meta.match(/:(.*?);/)[1];
            resolve({ base64, mimeType });
        };
        reader.onerror = () => reject(new Error('Failed to read the image file.'));
        reader.readAsDataURL(file);
    });
}

/**
 * Generate a detailed caption for the provided image file.
 * This is the primary function that components should call.
 *
 * @param {File} imageFile   - The image File object from an input/drop event
 * @returns {Promise<object>} - Caption result object with shape:
 *   {
 *     title: string,
 *     caption: string,
 *     tags: string[],
 *     mood: string,
 *     details: { subjects, setting, style }
 *   }
 * @throws {Error} - With a user-friendly message on failure
 */
export async function generateCaption(imageFile) {
    if (!imageFile) throw new Error('No image file provided.');

    const provider = (import.meta.env.VITE_AI_PROVIDER || PROVIDERS.GEMINI).toLowerCase();

    // Convert the file to base64 for API consumption
    const { base64, mimeType } = await fileToBase64(imageFile);

    switch (provider) {
        case PROVIDERS.GEMINI:
            return generateCaptionWithGemini(base64, mimeType);

        case PROVIDERS.LOCAL:
            return generateCaptionWithLocalModel(base64, mimeType);

        default:
            throw new Error(
                `Unknown AI provider: "${provider}". ` +
                `Set VITE_AI_PROVIDER to "gemini" or "local" in your .env file.`
            );
    }
}
