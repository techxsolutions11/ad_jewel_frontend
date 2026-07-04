import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
        <div className="fixed inset-0 bg-grid opacity-[0.25] pointer-events-none -z-50" />
        <div className="relative z-10 flex flex-col min-h-screen">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
