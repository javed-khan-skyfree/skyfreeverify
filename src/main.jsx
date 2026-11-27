import React from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

const rootElement = document.getElementById("root");
rootElement.style.display = "contents";
const root = createRoot(rootElement);
flushSync(() => root.render(<App />));
