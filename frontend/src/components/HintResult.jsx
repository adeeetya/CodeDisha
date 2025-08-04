import React from 'react';

function HintResult({ hints }) {
  if (!hints || hints.length === 0) {
    return <p>No hints to show yet.</p>;
  }

  return (
    <div>
      <h3> Tiered Hints</h3>
      <ul>
        {hints.map((hint, index) => (
          <li key={index}>
            <strong>Hint {index + 1}:</strong> {hint}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default HintResult;
