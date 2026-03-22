
const MOOD_EMOJI = {
  stressed: '😤', happy: '😊', sad: '😢',
  grateful: '🙏', motivated: '💪', reflective: '🤔'
};

const SENTIMENT_COLOR = {
  positive: '#22c55e', negative: '#ef4444', neutral: '#94a3b8'
};

export default function ResultCard({ sentiment, keywords, mood }) {
  return (
    <div className="result-card">
      <div className="mood-header">
        <span className="mood-emoji">{MOOD_EMOJI[mood] || '💭'}</span>
        <div>
          <h3>You seem {mood}</h3>
          <p style={{ color: SENTIMENT_COLOR[sentiment.label] }}>
            {sentiment.label} sentiment · score: {sentiment.score}
          </p>
        </div>
      </div>

      <div className="keywords">
        <p className="section-label">Key themes detected:</p>
        <div className="keyword-chips">
          {keywords.map((kw) => (
            <span key={kw} className="chip">{kw}</span>
          ))}
        </div>
      </div>
    </div>
  );
}