import goals from "./data/goals.json";
import distances from "./data/distances.json";
import { daysBetween, roundToDecimal } from "./functions";

distances.sort((a, b) => a.miles - b.miles);

function App() {
  const { startDate, endDate } = goals;
  const start = new Date(startDate);
  const end = new Date(endDate);
  const today = new Date();

  const totalDays = daysBetween(start, end);
  const daysSinceStart = daysBetween(start, today);
  const daysRemaining = daysBetween(today, end);
  return (
    <>
      <div className="flex gap-10 p-10">
        <div>
          <div>Welcome</div>
          <div>{startDate}</div>
          <div>{endDate}</div>
          <ul>
            <li>
              <strong>Total Days:</strong> {totalDays}
            </li>
            <li>
              <strong>Days since start:</strong> {daysSinceStart}
            </li>
            <li>
              <strong>Days remaining:</strong> {daysRemaining}
            </li>
          </ul>
        </div>
        <div>
          <ul className="inline-grid grid-cols-4 gap-x-1">
            <li className="col-span-4 grid grid-cols-subgrid py-1 border-b-1 border-b-slate-300 text-xs">
              <strong>Destination</strong>
              <strong>Distance</strong>
              <strong>Avg. Miles per day</strong>
              <strong>Avg. Miles per days remaining</strong>
            </li>
            {distances.map((item) => (
              <li
                className="col-span-4 grid grid-cols-subgrid py-1 border-b-1 border-b-slate-300"
                key={item.dest}
              >
                <span>{item.dest}</span>
                <span>{item.miles}</span>
                <span>{roundToDecimal(item.miles / totalDays, 2)}</span>
                <span>{roundToDecimal(item.miles / daysRemaining, 2)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default App;
