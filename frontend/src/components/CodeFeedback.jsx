import React from 'react';

function CodeFeedback({ feedback }) {
  if (!feedback) return <p>No feedback available yet.</p>;

  const { review, score, suggestions } = feedback;

  return (
    <div>
      <h3> Code Review</h3>
      <p><strong>Review:</strong> {review}</p>
      {score !== null && <p><strong>Score:</strong> {score} / 10</p>}

      {suggestions && suggestions.length > 0 && (
        <>
          <h4> Suggestions for Improvement:</h4>
          <ul>
            {suggestions.map((suggestion, idx) => (
              <li key={idx}>{suggestion}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default CodeFeedback;
