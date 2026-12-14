// Renders product names in the two-tone house style: ACCU / ASSET in navy, KOUNT in burgundy.
export default function Wordmark({ name, className = '' }) {
  const match = name.match(/^(ACCU|ASSET)(KOUNT)(.*)$/);
  if (!match) return <span className={`wordmark ${className}`}>{name}</span>;
  const [, lead, kount, rest] = match;
  return (
    <span className={`wordmark ${className}`}>
      {lead}
      <span className="wordmark__accent">{kount}</span>
      {rest}
    </span>
  );
}
