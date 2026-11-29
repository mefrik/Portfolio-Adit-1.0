const AI_ENDPOINT = import.meta.env.VITE_AI_ENDPOINT;

export async function askPortfolioAI(message, history = []) {
  if (!AI_ENDPOINT) {
    throw new Error('AI Assistant endpoint is not configured.');
  }

  const response = await fetch(AI_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message,
      history: history.slice(-6),
    }),
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      payload.error || 'The AI service is temporarily unavailable.'
    );
  }

  if (typeof payload.answer !== 'string' || !payload.answer.trim()) {
    throw new Error('The AI service returned an invalid response.');
  }

  return {
    answer: payload.answer,
    mode: payload.mode || 'cloud',
    sources: payload.sources || [],
  };
}