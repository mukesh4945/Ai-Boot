export const convertTextToSpeech = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ success: false, message: "Text is required" });
    }

    res.json({
      success: true,
      message: "Voice feature coming soon...",
      text: text
    });

  } catch (error) {
    res.status(500).json({ success: false, message: "Voice service error" });
  }
};