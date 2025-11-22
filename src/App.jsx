import { BrowserRouter, Routes, Route } from "react-router-dom";
import Form from "./componet/Form";
import Quiz from "./componet/Quiz";
import Dashboard from "./componet/Dashboard";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Form />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
