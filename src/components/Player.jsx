import { useRef, useState } from "react";

export default function Player() {
  const playerName = useRef();
  const [enteredPlayerName, setEnteredPlayerName] = useState(null);

  function handleClick() {
    const name = playerName.current.value.trim();
    if (name) {
      setEnteredPlayerName(name);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    handleClick();
  }

  return (
    <section id="player">
      <h2>Welcome {enteredPlayerName ?? "unknown entity"}</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" ref={playerName} />
        <button type="submit">Set Name</button>
      </form>
    </section>
  );
}
