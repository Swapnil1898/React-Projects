import { BrowserRouter, Routes, Route } from "react-router-dom";
import Todo from "./components/todo-project/Todo";

// Module 4 imports
import Weather from "./components/Weather/Weather";
import Forecast from "./components/Weather/WeatherForecast";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Module 3 → Todo Project */}
        <Route path="/" element={<Todo />} />

        {/* Module 4 → Weather Page */}
        <Route path="/weather" element={<Weather />} />

        {/* Module 4 → Forecast Page */}
        <Route path="/forecast" element={<Forecast />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
