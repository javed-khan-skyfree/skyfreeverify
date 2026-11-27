import siteMarkup from "./siteMarkup.js";

export default function App() {
  return <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: siteMarkup }} />;
}
