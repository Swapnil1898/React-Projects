import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <h1>Welcome</h1>
      <Link to="/weather">Go to Weather App</Link>
    </div>
  );
}
