import './AnimationControls.css';

const SPEEDS = [
  { label: '🐌 느리게', value: 0.5 },
  { label: '😺 보통', value: 1 },
  { label: '🚀 빠르게', value: 2 },
];

export function AnimationControls({ isPlaying, speed, onToggle, onSpeedChange }) {
  return (
    <div className="controls">
      <button
        className={`play-btn ${isPlaying ? 'playing' : 'paused'}`}
        onClick={onToggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        {isPlaying ? '⏸ 정지' : '▶ 시작'}
      </button>

      <div className="speed-group" role="group" aria-label="속도 선택">
        {SPEEDS.map(({ label, value }) => (
          <button
            key={value}
            className={`speed-btn ${speed === value ? 'active' : ''}`}
            onClick={() => onSpeedChange(value)}
            aria-pressed={speed === value}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
