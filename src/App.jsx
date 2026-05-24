import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthScreen from "./screens/AuthScreen";
import HomeScreen from "./screens/HomeScreen";

export default function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<HomeScreen />} />

        <Route path="/auth" element={<AuthScreen />} />

      </Routes>
    </BrowserRouter>
  );
}