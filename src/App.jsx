import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthScreen from "./screens/AuthScreen";
import MainScreen from "./screens/MainScreen";

export default function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<MainScreen />} />

      </Routes>
    </BrowserRouter>
  );
}