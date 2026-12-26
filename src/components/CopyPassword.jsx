import { useEffect, useState } from "react";
import { STRATEGY_PASSWORD } from "../data/resources";

function CopyPassword() {
  const [status, setStatus] = useState("Copy");

  // puts the button text back after 2 seconds
  useEffect(() => {
    if (status === "Copy") return;
    const id = setTimeout(() => setStatus("Copy"), 2000);
    return () => clearTimeout(id);
  }, [status]);

  const copy = () => {
    navigator.clipboard.writeText(STRATEGY_PASSWORD).then(
      () => setStatus("Copied"),
      () => setStatus("Copy failed"),
    );
  };

  return (
    <div className="library__password">
      <span>
        Password: <code>{STRATEGY_PASSWORD}</code>
      </span>
      <button type="button" className="library__copy" onClick={copy}>
        <span aria-live="polite">{status}</span>
      </button>
    </div>
  );
}

export default CopyPassword;