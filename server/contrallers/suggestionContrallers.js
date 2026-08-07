/* const { generatesuggestion } = require("../services/geminiApi");

let cachedSuggestions = null;
let lastGenerated = 0;
const CACHE_TIME = 24 * 60 * 60 * 1000; 
async function getSuggestion(req, res) {
  try {
    const now = Date.now();

    if (
      cachedSuggestions &&
      now - lastGenerated < CACHE_TIME
    ) {
      return res.json({
        success: true,
        respon: cachedSuggestions,
      });
    }

    const result = await generatesuggestion();
   console.log(result)
    cachedSuggestions = result;
    lastGenerated = now;

    return res.json({
      success: true,
      respon: result,
    });

  }catch (error) {
    console.error(error);

    return res.status(500).json({
        success: false,
        message: error.message,
    });
}
}

module.exports = { getSuggestion }; */