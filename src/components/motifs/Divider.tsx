import './Divider.css';

type DividerProps = {
  variant?: 'line' | 'glyph';
};

function Divider({ variant = 'line' }: DividerProps) {
  if (variant === 'glyph') {
    return (
      <span className="divider divider--glyph" aria-hidden="true">
        &amp;
      </span>
    );
  }

  return (
    <svg className="divider divider--line" viewBox="0 0 120 16" role="presentation" aria-hidden="true">
      <line x1="0" y1="8" x2="48" y2="8" />
      <path d="M60 2 L66 8 L60 14 L54 8 Z" />
      <line x1="72" y1="8" x2="120" y2="8" />
    </svg>
  );
}

export default Divider;
