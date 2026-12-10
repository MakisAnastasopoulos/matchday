import { StandingsRow } from "./components/StandingsRow";
import { standings } from "./data/mock";

function App() {
  return (
    <div>
      <h1>Matchday</h1>
      <ul>
        {standings.map((row) => (
          <StandingsRow key={row.team.id} row={row} />
        ))}
      </ul>
    </div>
  );
}

export default App;
