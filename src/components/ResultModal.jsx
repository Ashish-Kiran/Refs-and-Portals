import { createPortal } from "react-dom";

export default function ResultModal({
  ref,
  result,
  targetTime,
  timeRemaining,
  onClose,
}) {
  if (!result) {
    return null;
  }

  const won = result === "won";

  return createPortal(
    <dialog ref={ref} className="result-modal" onClose={onClose}>
      <h2>You {won ? "won" : "lost"}</h2>
      <p>
        The target time was <strong>{targetTime} seconds</strong>
      </p>
      {won ? (
        <p>
          You stopped the timer with{" "}
          <strong>{timeRemaining.toFixed(2)} seconds left</strong>
        </p>
      ) : (
        <p>
          <strong>Time expired!</strong>
        </p>
      )}
      <form method="dialog">
        <button>Close</button>
      </form>
    </dialog>,
    document.getElementById("modal")
  );
}
