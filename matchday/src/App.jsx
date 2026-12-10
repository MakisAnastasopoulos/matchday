import { standings } from "./data/mock";

function App() {
  return (
    <div>
      <h1>Matchday</h1>
      <ul>
        {standings.map((row) => (
          <li key={row.team.id}>
            {row.position}. {row.team.shortName} {row.points}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
