const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.index = (req, res) => {
  res.render("chatbot");
};

exports.chat = async (req, res) => {
  try {
    const { message } = req.body;

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const result = await model.generateContent(message);

    const response = result.response.text();

    res.json({
      success: true,
      response,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      response: "Terjadi kesalahan",
    });
  }
};
