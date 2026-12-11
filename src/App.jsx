import { useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  async function getMessage() {
    const response = await fetch("api/hello");
    if (!response.ok) {
      throw new Error("Unable to load the message");
    }
    const data = await response.json();
    setMessage(data.message);
  }

  return (
    <main>
      <h1>FastAPI + React</h1>
      <button onClick={getMessage}>Get greeting</button>
      {message && <p>{message}</p>}
    </main>
  );
}

export default App;
