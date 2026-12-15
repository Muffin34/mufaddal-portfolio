import { useEffect } from "react";
import {
  BrowserRouter,
  Link,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Work from "./pages/Work";
import Home from "./pages/Home";
import { Header } from "./components/Portfolio";

function RoutePosition() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    document.title =
      pathname === "/work"
        ? "Selected Work | Mufaddal Kachwala"
        : "Mufaddal Kachwala | Senior AI-Powered Motion Graphics Designer";
    if (hash) {
      const aliases: Record<string, string> = {
        "#top": "main",
        "#work": "selected-work",
        "#spotlight": "product-motion",
      };
      const target = document.getElementById(aliases[hash] ?? hash.slice(1));
      target?.scrollIntoView({ behavior: "instant" });
    } else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, key]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <RoutePosition />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/app.html" element={<Home />} />
        <Route path="/index.html" element={<Home />} />
        <Route
          path="*"
          element={
            <>
              <Header />
              <NotFound />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

function NotFound() {
  return (
    <main className="wrap section" id="main">
      <h1>Page not found</h1>
      <p>This page may have moved.</p>
      <Link className="text-link" to="/">
        Back to home
      </Link>
    </main>
  );
}
