// Shows the AI-generated personalized response
export default function AIReply({ reply }) {
  return (
    <div className="ai-reply">
      <div className="ai-label">✦ MindNote says</div>
      <p>{reply}</p>
    </div>
  );
}