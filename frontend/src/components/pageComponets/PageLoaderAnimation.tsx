import type { CSSProperties } from "react";

interface LoaderProps {
  size?: number;
  color?: string;
  text?: string;
}

const styles = `
.loader {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: fixed;
  inset: 0;
  z-index: 1000;
  box-sizing: border-box;
  gap: 12px;
  padding: 24px;
}
.loader__bars {
  display: flex;
  align-items: center;
  gap: 6px;
  height: var(--size);
}
.loader__bars span {
  width: calc(var(--size) / 7);
  height: 100%;
  border-radius: 999px;
  background: var(--color);
  animation: loader-wave 1s ease-in-out infinite;
}
.loader__bars span:nth-child(2) { animation-delay: 0.1s; }
.loader__bars span:nth-child(3) { animation-delay: 0.2s; }
.loader__bars span:nth-child(4) { animation-delay: 0.3s; }
.loader__bars span:nth-child(5) { animation-delay: 0.4s; }
.loader__text {
  margin: 0;
  color: var(--color);
  font-weight: 600;
}
@keyframes loader-wave {
  0%, 100% { transform: scaleY(0.35); opacity: 0.5; }
  50% { transform: scaleY(1); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .loader__bars span { animation-name: loader-fade; }
}
@keyframes loader-fade {
  50% { opacity: 0.4; }
}
`;

export function PageLoaderAnimation({
  size = 48,
  color = "#16a34a",
  text = "Loading...",
}: LoaderProps) {
  return (
    <div
      className="loader"
      role="status"
      style={{ "--size": `${size}px`, "--color": color } as CSSProperties}
    >
      <style>{styles}</style>
      <div className="loader__bars" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} />
        ))}
      </div>
      <p className="loader__text">{text}</p>
    </div>
  );
}
