import "./App.css";
import { useState } from "react";

function App() {
  const [greetingMessage, setGreetingMessage] = useState("Greeting Message");
  const [draftMessage, setDraftMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setGreetingMessage(draftMessage || greetingMessage);
  }

  return (
    <div className="App">
      <div className="greeting-container">{greetingMessage}</div>
      <form onSubmit={handleSubmit}>
        <div className="input-container">
          <label htmlFor="greeting-message">New Greeting Message</label>
          <input
            id="greeting-message"
            type="text"
            value={draftMessage}
            onChange={(event) => setDraftMessage(event.target.value)}
          />
        </div>
        <div className="buttons">
          <button type="submit">Update text</button>
        </div>
      </form>
    </div>
  );
}

export default App;
