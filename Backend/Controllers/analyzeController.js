const { analyzeSentiment, extractKeywords, detectMood } = require('../nlp/processor');
const Groq = require('groq-sdk');

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function analyzeEntry(req, res) {
  const { text } = req.body;

  if (!text || text.trim().length < 10) {
    return res.status(400).json({ error: 'Please write at least a sentence.' });
  }

  const sentiment = analyzeSentiment(text);
  const keywords = extractKeywords(text);
  const mood = detectMood(text);

  const prompt = `
You are a compassionate wellness companion. A user has written this journal entry:

"${text}"

Their detected mood is: ${mood}
Sentiment: ${sentiment.label} (score: ${sentiment.score})
Key themes: ${keywords.join(', ')}

  `.trim();

  try {
    const response = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile', 
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 300,
    });

    const aiReply = response.choices[0].message.content;
    return res.json({ sentiment, keywords, mood, aiReply });

  } catch (err) {
    console.error('Groq API error:', err.message);
    return res.status(500).json({ error: 'AI service unavailable. Try again.' });
  }
}

module.exports = { analyzeEntry };