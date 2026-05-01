import './styles/global.css';
import './App.css';
import { DancingCat } from './components/DancingCat';
import { AnimationControls } from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';

function StarField() {
  return (
    <div className="starfield" aria-hidden="true">
      {Array.from({ length: 30 }, (_, i) => (
        <span
          key={i}
          className="star"
          style={{
            left: `${(i * 37 + 5) % 100}%`,
            top: `${(i * 53 + 10) % 85}%`,
            animationDelay: `${(i * 0.3) % 3}s`,
            animationDuration: `${1.5 + (i * 0.2) % 2}s`,
            fontSize: `${0.4 + (i * 0.1) % 0.8}rem`,
          }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}

export default function App() {
  const { isPlaying, speed, toggle, changeSpeed } = useAnimation();

  return (
    <main className="app">
      <StarField />

      <div className="card">
        <h1 className="title">
          <span className="emoji">🎤</span> 고양이의 댄스 타임
        </h1>
        <p className="subtitle">{isPlaying ? '신나게 춤추는 중...🕺' : '잠깐 쉬는 중...😴'}</p>

        <DancingCat isPlaying={isPlaying} speed={speed} />

        <AnimationControls
          isPlaying={isPlaying}
          speed={speed}
          onToggle={toggle}
          onSpeedChange={changeSpeed}
        />
      </div>
    </main>
  );
}
