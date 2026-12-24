import { useEffect, useState } from "react";

const STATUS_LABELS = {
  checking: "Checking API...",
  connected: "API Connected",
  disconnected: "API Offline",
};

function App() {
  // Possible values: "checking" | "connected" | "disconnected"
  const [apiStatus, setApiStatus] = useState("checking");

  useEffect(() => {
    const controller = new AbortController();

    async function checkApiHealth() {
      try {
        const response = await fetch("/api/health", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Health check failed");
        }

        const data = await response.json();
        setApiStatus(data.status === "ok" ? "connected" : "disconnected");
      } catch (error) {
        // Ignore the error if the request was canceled on unmount
        if (error.name !== "AbortError") {
          setApiStatus("disconnected");
        }
      }
    }

    checkApiHealth();

    // Cancel the request if the component unmounts early
    return () => controller.abort();
  }, []);

  return (
    <main className="page">
      <section className="card">
        <h1>SkillSwap</h1>
        <p className="subtitle">Peer-to-peer skill exchange platform</p>

        <div className={`badge badge--${apiStatus}`} role="status">
          <span className="badge__dot" aria-hidden="true" />
          <span>{STATUS_LABELS[apiStatus]}</span>
        </div>
      </section>
    </main>
  );
}

export default App;
