import React, { useState } from 'react';
import { BASE_URL } from '../config';

function HintForm({ setHints }) {
  const [problem, setProblem] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(" Form submitted with problem:", problem);  // Debug log

    if (!problem.trim()) {
      alert("Please enter a problem statement.");
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}/get-hint`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ problem })
      });

      console.log(" Response object:", response);

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      console.log("✅ Parsed data:", data);

      if (data.hints && Array.isArray(data.hints)) {
        setHints(data.hints);
      } else {
        setHints(['⚠️ Invalid response format from server.']);
      }
    } catch (error) {
      console.error('❌ Error fetching hints:', error);
      setHints(['⚠️ Failed to get hints. Try again later.']);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Paste your DSA problem:
        <textarea
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
          rows={25}
          style={{ width: '100%', marginTop: '8px' }}
          placeholder='Please paste your question here'
        />
      </label>
      <button type="submit" style={{ marginTop: '10px' }}>
        Get Hint
      </button>
    </form>
  );
}

export default HintForm;
