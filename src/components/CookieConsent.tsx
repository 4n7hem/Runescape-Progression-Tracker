import { useState } from "react";

export default function CookieConsent() {
  const [visible, setVisible] = useState(
    () => localStorage.getItem("storage-consent") === null
  );

  const accept = () => {
    localStorage.setItem("storage-consent", "accepted");
    setVisible(false);
  };

  const reject = () => {
    localStorage.setItem("storage-consent", "rejected");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie-banner">
      <div>
        <h3>We use browser storage</h3>
        <p>
          This website uses browser storage to save your graph
          preferences, including node positions and selections.
          This allows your changes to persist between visits.
        </p>
      </div>

      <div className="cookie-actions">
        <button onClick={reject}>
          Reject
        </button>

        <button onClick={accept}>
          Accept
        </button>
      </div>
    </div>
  );
}