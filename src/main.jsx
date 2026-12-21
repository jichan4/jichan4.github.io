import { render } from "@solidjs/web";
import App from "./App.jsx";
import "./styles.css";

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root element");
render(() => <App />, root);
