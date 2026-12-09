import "./index.css";
import React from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";

const container = document.getElementById("root")!;
const splash = document.getElementById("entry-splash");
const root = createRoot(container);

function Entry() {
  React.useEffect(() => {
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : 650;
    const timer = window.setTimeout(() => {
      splash?.remove();
      container.inert = false;
    }, delay);
    return () => window.clearTimeout(timer);
  }, []);

  return <App />;
}

container.inert = Boolean(splash);
root.render(
  <React.StrictMode>
    <Entry />
  </React.StrictMode>
);
