import axios from "axios";

const API_KEY = process.env.OPENAI_API_KEY; // Ya Grok API key

export const getAIResponse = async (userMessage) => {
  try {
    // Agar OpenAI key nahi hai toh smart fallback responses
    if (!API_KEY) {
      return getSmartFallbackResponse(userMessage);
    }

    // Real OpenAI Integration
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are a helpful, friendly, and intelligent AI assistant. Give natural, specific, and useful answers."
          },
          {
            role: "user",
            content: userMessage
          }
        ],
        max_tokens: 150,
        temperature: 0.7
      },
      {
        headers: {
          "Authorization": `Bearer ${API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    return response.data.choices[0].message.content.trim();

  } catch (error) {
    console.error("AI API Error:", error.message);
    return getSmartFallbackResponse(userMessage);
  }
};

// Smart Fallback (Better than before)
const getSmartFallbackResponse = (message) => {
  const lowerMsg = message.toLowerCase();

  if (lowerMsg.includes("hello") || lowerMsg.includes("hi")) {
    return "Hello Mukesh! Kaise ho aaj?";
  }
  if (lowerMsg.includes("5g phone") || lowerMsg.includes("phone")) {
    return "5G phone ke liye best options hain: iPhone 16, Samsung Galaxy S24, ya OnePlus 12. Budget kitna hai?";
  }
  if (lowerMsg.includes("kaise ho") || lowerMsg.includes("how are you")) {
    return "Main toh badhiya hu! 😊 Tum batao, aaj kya help chahiye?";
  }
  if (lowerMsg.includes("naam")) {
    return "Mera naam Grok hai, xAI ka AI assistant. Tumhara naam Mukesh hai na?";
  }

  // Default smart reply
  return `Samajh gaya! Tumne kaha "${message}". Mujhe aur thoda detail batao taaki main accha jawab de saku.`;
};