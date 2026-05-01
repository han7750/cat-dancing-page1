import { useEffect, useState } from 'react';
import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';
import './DancingCat.css';

const NOTES = ['♪', '♫', '♬', '🎵', '🎶'];

function MusicNote({ id, isPlaying }) {
  const note = NOTES[id % NOTES.length];
  const left = 15 + (id * 23) % 70;
  const delay = (id * 0.4) % 2;
  const duration = 1.8 + (id * 0.3) % 1.2;

  return (
    <span
      className="music-note"
      style={{
        left: `${left}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
        animationPlayState: isPlaying ? 'running' : 'paused',
      }}
    >
      {note}
    </span>
  );
}

export function DancingCat({ isPlaying, speed }) {
  const [notes, setNotes] = useState([0, 1, 2, 3, 4]);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setNotes(prev => prev.map(n => (n + 5)));
    }, 2000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const animationState = isPlaying ? 'running' : 'paused';
  const danceDuration = `${1.2 / speed}s`;
  const swayDuration = `${0.8 / speed}s`;

  return (
    <div className="stage">
      <div
        className="spotlight"
        style={{ animationPlayState: animationState }}
      />

      <div className="notes-container">
        {notes.map(id => (
          <MusicNote key={id} id={id} isPlaying={isPlaying} />
        ))}
      </div>

      <div
        className="cat-wrapper"
        style={{
          animationPlayState: animationState,
          animationDuration: danceDuration,
        }}
      >
        <div
          className="cat-sway"
          style={{
            animationPlayState: animationState,
            animationDuration: swayDuration,
          }}
        >
          <img
            src={catSvg}
            alt="dancing cat"
            className="cat-image"
            draggable={false}
          />
        </div>
      </div>

      <div className="stage-floor" />
    </div>
  );
}
