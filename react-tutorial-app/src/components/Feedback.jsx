export default function Feedback({ tips, passed }) {
  if (passed) {
    return (
      <div className="feedback feedback--pass">
        <span className="feedback__icon">✓</span>
        <span>Great work! All checks passed. Move to the next lesson!</span>
      </div>
    );
  }

  if (tips.length === 0) {
    return (
      <div className="feedback feedback--idle">
        Click <strong>Run &amp; Check</strong> to validate your code.
      </div>
    );
  }

  return (
    <div className="feedback feedback--tips">
      <p className="feedback__heading">Almost there — here are some hints:</p>
      <ul>
        {tips.map((tip, i) => (
          <li key={i}>{tip}</li>
        ))}
      </ul>
    </div>
  );
}
