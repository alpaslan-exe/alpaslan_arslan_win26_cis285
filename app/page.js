const apiBaseUrl = process.env.API_BASE_URL || "http://127.0.0.1:3001";

async function getBackendStatus() {
  try {
    const response = await fetch(`${apiBaseUrl}/api/status`, {
      cache: "no-store"
    });

    if (!response.ok) {
      return null;
    }

    return response.json();
  } catch {
    return null;
  }
}

export default async function Home() {
  const status = await getBackendStatus();
  const connected = status?.connected === true;

  return (
    <main>
      <section className="status" aria-live="polite">
        {connected ? (
          <h1>{status.message}</h1>
        ) : (
          <>
            <h1>Backend disconnected</h1>
            <p>Start the Express server to display the final exam message.</p>
          </>
        )}
      </section>
    </main>
  );
}
