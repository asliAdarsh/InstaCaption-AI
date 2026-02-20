/**
 * useCaptionGenerator.js
 * ─────────────────────────────────────────────────────────────
 * Custom React hook that manages caption generation state.
 * Components use this hook to trigger generation and read state.
 * ─────────────────────────────────────────────────────────────
 */

import { useState, useCallback } from 'react';
import { generateCaption } from '../services/aiService';

/**
 * @typedef {Object} CaptionState
 * @property {'idle'|'loading'|'success'|'error'} status
 * @property {object|null} result   - Caption result on success
 * @property {string|null} error    - Error message on failure
 * @property {number} elapsedMs     - Time taken in milliseconds
 */

/**
 * Hook that provides caption generation with loading/error state.
 *
 * @returns {{
 *   status: string,
 *   result: object|null,
 *   error: string|null,
 *   elapsedMs: number,
 *   generate: (file: File) => Promise<void>,
 *   reset: () => void,
 * }}
 */
export function useCaptionGenerator() {
    const [status, setStatus] = useState('idle');     // 'idle' | 'loading' | 'success' | 'error'
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const [elapsedMs, setElapsedMs] = useState(0);

    /**
     * Trigger caption generation for the given image File.
     * Updates state throughout the async lifecycle.
     */
    const generate = useCallback(async (imageFile) => {
        setStatus('loading');
        setResult(null);
        setError(null);

        const startTime = performance.now();

        try {
            const captionResult = await generateCaption(imageFile);
            const elapsed = Math.round(performance.now() - startTime);
            setElapsedMs(elapsed);
            setResult(captionResult);
            setStatus('success');
        } catch (err) {
            console.error('[useCaptionGenerator] Error:', err);
            setError(err.message || 'An unexpected error occurred.');
            setStatus('error');
        }
    }, []);

    /** Reset state back to idle (e.g., when user picks a new image). */
    const reset = useCallback(() => {
        setStatus('idle');
        setResult(null);
        setError(null);
        setElapsedMs(0);
    }, []);

    return { status, result, error, elapsedMs, generate, reset };
}
