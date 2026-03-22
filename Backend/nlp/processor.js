
const natural = require('natural');
const { WordTokenizer, SentimentAnalyzer, PorterStemmer } = natural;

const tokenizer = new WordTokenizer();

const analyzer = new SentimentAnalyzer('English', PorterStemmer, 'afinn');


const MOOD_MAP = {
  stressed:  ['stress', 'overwhelm', 'pressure', 'deadline', 'panic', 'anxious'],
  happy:     ['happy', 'great', 'joy', 'excited', 'wonderful', 'amazing', 'love'],
  sad:       ['sad', 'cry', 'lonely', 'miss', 'hurt', 'depressed', 'empty'],
  grateful:  ['grateful', 'thankful', 'blessed', 'appreciate', 'lucky'],
  motivated: ['goal', 'achieve', 'focus', 'plan', 'grind', 'hustle', 'succeed'],
};

function detectMood(text) {
  const lower = text.toLowerCase();
 
  for (const [mood, keywords] of Object.entries(MOOD_MAP)) {
    if (keywords.some(kw => lower.includes(kw))) return mood;
  }
  return 'reflective'; 
}

function extractKeywords(text) {
  const tokens = tokenizer.tokenize(text.toLowerCase());

  const stopWords = new Set(['the','a','an','is','it','i','me','my','and','or','but','in','on','at','to','for','of','was','were','are','be','have','has','had','do','did','this','that','with','not']);
  return [...new Set(tokens.filter(t => t.length > 3 && !stopWords.has(t)))].slice(0, 6);
}

function analyzeSentiment(text) {
  const tokens = tokenizer.tokenize(text);

  const score = analyzer.getSentiment(tokens);
  let label = 'neutral';
  if (score > 0.05) label = 'positive';
  if (score < -0.05) label = 'negative';
  return { score: parseFloat(score.toFixed(2)), label };
}

module.exports = { analyzeSentiment, extractKeywords, detectMood };