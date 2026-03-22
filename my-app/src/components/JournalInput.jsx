
import { useState } from 'react';
import axios from 'axios';

export default function JournalInput({ onResult, onLoading }) {
  const [text, setText] = useState('');

  const handleSubmit = async () => {
    if (!text.trim()) return;
    onLoading(true); 

    try {
      const { data } = await axios.post('http://localhost:5000/api/analyze', { text });
      onResult(data); 
    } catch (err) {
      alert('Something went wrong. Is the server running?');
    } finally {
      onLoading(false);
    }
  };

  return (
    <div className="input-section">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="How are you feeling today? Write freely..."
        rows={6}
      />
      <button onClick={handleSubmit} disabled={text.length < 10}>
        Analyze My Entry ✨
      </button>
    </div>
  );
}