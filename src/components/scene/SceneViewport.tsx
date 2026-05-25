const boardSquares = Array.from({ length: 64 }, (_, index) => {
  const row = Math.floor(index / 8);
  const column = index % 8;
  const isDark = (row + column) % 2 === 1;

  return {
    id: `${row}-${column}`,
    tone: isDark ? 'scene-square scene-square--dark' : 'scene-square',
  };
});

export function SceneViewport() {
  return (
    <div
      className="scene-viewport"
      data-testid="scene-viewport"
      aria-label="Board preview"
      role="img"
    >
      <div className="scene-viewport__glow" />
      <div className="scene-viewport__platform" />
      <div className="scene-viewport__board">
        {boardSquares.map((square) => (
          <span
            key={square.id}
            className={square.tone}
          />
        ))}
      </div>
      <div className="scene-piece scene-piece--light" />
      <div className="scene-piece scene-piece--dark" />
    </div>
  );
}
