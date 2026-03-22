import { useState } from 'react';
import JournalInput from './components/JournalInput';
import ResultCard from './components/ResultCard';
import AIReply from './components/AIReply';
import './App.css';

export default function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  return (
    <div className="app">
      <header>
        <h1>🧠 MindNote</h1>
        <p>Your AI-powered journal companion</p>
      </header>

      <JournalInput onResult={setResult} onLoading={setLoading} />

      {loading && <div className="loader">Analyzing your entry...</div>}

      {result && !loading && (
        <>
          <ResultCard
            sentiment={result.sentiment}
            keywords={result.keywords}
            mood={result.mood}
          />
          <AIReply reply={result.aiReply} />
        </>
      )}
    </div>
  );
}