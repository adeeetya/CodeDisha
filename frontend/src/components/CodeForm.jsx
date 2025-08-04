import React, { useState } from 'react';
import { BASE_URL } from '../config';

function CodeForm({ setFeedback }) {
  const [code, setCode] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!code.trim()) return;

    try {
      const response = await fetch(`${BASE_URL}/submit-code`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });

      const data = await response.json();
      setFeedback(data); // expects { roast, score, suggestions }
    } catch (error) {
      console.error('Error submitting code:', error);
      setFeedback({
        roast: ' Could not process your code. Try again later.',
        score: null,
        suggestions: [],
      });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Paste your solution code:
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          rows={25}
          style={{ width: '100%', marginTop: '8px', fontFamily: 'monospace' }}
          placeholder='Please paste your solution here'
        />
      </label>
      <button type="submit" style={{ marginTop: '10px' }}>
        Get Feedback
      </button>
    </form>
  );
}

export default CodeForm;
