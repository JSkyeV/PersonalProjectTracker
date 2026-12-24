import { createRoot } from "react-dom/client";
import App from "./App";

// Render the App component into the root element
const domNode = document.getElementById("root");
if (!domNode) throw new Error("Failed to find the root element");

const root = createRoot(domNode);
root.render(<App />);
