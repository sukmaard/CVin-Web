import { useState } from 'react';
import { enhanceDescription, generateProfileSummary } from '../utils/openaiService';

export function useAI() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const enhance = async (description) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await enhanceDescription(description);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const generateSummary = async (cvData) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await generateProfileSummary(cvData);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    enhance,
    generateSummary,
    isLoading,
    error,
  };
}
