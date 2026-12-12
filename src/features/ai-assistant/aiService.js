const AI_ENDPOINT = import.meta.env.VITE_AI_ENDPOINT;

const MAX_HISTORY_ITEMS = 6;
const REQUEST_TIMEOUT = 35000;

export async function askPortfolioAI(message, history = [], options = {}) {
  if (!AI_ENDPOINT) {
    throw new Error("Luna AI endpoint is not configured.");
  }

  const cleanMessage = String(message || "").trim();

  if (!cleanMessage) {
    throw new Error("Please enter a message.");
  }

  if (cleanMessage.length > 1200) {
    throw new Error("Your message is too long.");
  }

  const controller = new AbortController();

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, REQUEST_TIMEOUT);

  const externalSignal = options.signal;

  const abortRequest = () => controller.abort();

  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort();
    } else {
      externalSignal.addEventListener("abort", abortRequest, { once: true });
    }
  }

  try {
    const validHistory = Array.isArray(history)
      ? history
          .filter(
            (item) =>
              item &&
              ["user", "assistant"].includes(item.role) &&
              typeof item.content === "string" &&
              item.content.trim(),
          )
          .slice(-MAX_HISTORY_ITEMS)
          .map((item) => ({
            role: item.role,
            content: item.content.trim(),
          }))
      : [];

    const response = await fetch(AI_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: cleanMessage,
        history: validHistory,
      }),
      signal: controller.signal,
    });

    let payload;

    try {
      payload = await response.json();
    } catch {
      throw new Error("Luna received an invalid response from the server.");
    }

    if (!response.ok) {
      const serverMessage =
        typeof payload?.error === "string"
          ? payload.error
          : "Luna is temporarily unavailable. Please try again.";

      const error = new Error(serverMessage);
      error.status = response.status;

      throw error;
    }

    if (typeof payload?.answer !== "string" || !payload.answer.trim()) {
      throw new Error("Luna could not generate a valid response.");
    }

    return {
      answer: payload.answer.trim(),
      mode: payload.mode || "cloud",
      sources: Array.isArray(payload.sources) ? payload.sources : [],
    };
  } catch (error) {
    if (error.name === "AbortError") {
      if (externalSignal?.aborted) {
        throw new Error("Request cancelled.");
      }

      throw new Error("Luna is taking too long to respond. Please try again.");
    }

    if (error instanceof TypeError) {
      throw new Error(
        "Unable to connect to Luna. Please check your internet connection.",
      );
    }

    throw error;
  } finally {
    clearTimeout(timeoutId);

    externalSignal?.removeEventListener("abort", abortRequest);
  }
}
