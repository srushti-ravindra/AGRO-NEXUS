const { generateAIResponse } = require("../services/gemini.service");

exports.chat = async (req, res) => {
  try {
    const { message, language = 'en' } = req.body;

    if (!message) {
      return res.status(400).json({ 
        success: false, 
        error: "Message is required" 
      });
    }

    // Language mapping for Gemini prompts
    const languageNames = {
      en: 'English',
      hi: 'Hindi',
      kn: 'Kannada'
    };

    const targetLanguage = languageNames[language] || 'English';

    // Create language-aware farming assistant prompt
    const systemPrompt = `You are an expert agricultural assistant helping farmers with their questions. 
Respond in ${targetLanguage} language.
Provide practical, actionable advice about:
- Crop cultivation and management
- Soil health and fertilizers
- Pest and disease control
- Government schemes and subsidies
- Weather and irrigation
- Modern farming techniques

Keep your responses concise, practical, and farmer-friendly.`;

    const fullPrompt = `${systemPrompt}\n\nFarmer's Question: ${message}\n\nYour Response (in ${targetLanguage}):`;

    // Use existing Gemini service with retry logic
    const aiResponse = await generateAIResponse(fullPrompt);

    res.json({
      success: true,
      reply: aiResponse,
      language: language
    });

  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({ 
      success: false, 
      error: "Failed to generate response. Please try again." 
    });
  }
};
