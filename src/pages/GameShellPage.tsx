import { SceneViewport } from '@/components/scene/SceneViewport';

const shellTasks = [
  'Reserve the main scene area for the board renderer',
  'Keep the route stable for future chess state integration',
  'Expose room for controls, status, and captured-piece UI',
];

export function GameShellPage() {
  return (
    <section className="game-shell">
      <div className="game-shell__header">
        <div>
          <h1>Game shell</h1>
          <p className="game-shell__lede">
            The board renderer and chess state can drop into this surface
            without changing the route contract.
          </p>
        </div>
      </div>

      <div className="game-shell__grid">
        <SceneViewport />

        <aside className="status-card status-card--tall">
          <p className="status-card__label">Next layers</p>
          <ul className="status-card__list">
            {shellTasks.map((task) => (
              <li key={task}>{task}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
