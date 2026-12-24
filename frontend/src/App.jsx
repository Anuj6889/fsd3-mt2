import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Complaints from "./pages/Complaints";
import SubmitComplaint from "./pages/SubmitComplaint";
import ComplaintDetails from "./pages/ComplaintDetails";
export default function App() {
  const [hash, set] = useState(location.hash);
  useEffect(() => {
    const change = () => {
      set(location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  const [page, id] = hash.slice(1).split("/");
  return (
    <>
      <Navbar page={page} />
      <main key={hash}>
        {page === "submit" ? (
          <SubmitComplaint />
        ) : page === "complaints" ? (
          id ? (
            <ComplaintDetails id={id} />
          ) : (
            <Complaints />
          )
        ) : (
          <Dashboard />
        )}
      </main>
      <footer>
        {import.meta.env.VITE_STUDENT_NAME || "Anuj Gupta"} · Roll number{" "}
        {import.meta.env.VITE_ROLL_NUMBER || "2500320100242"}
      </footer>
    </>
  );
}
