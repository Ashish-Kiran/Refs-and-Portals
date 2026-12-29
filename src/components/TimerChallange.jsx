import { useEffect, useRef, useState } from "react";
import ResultModal from "./ResultModal";

export default function TimerChallenge({ title, targetTime }) {
  const timer = useRef();
  const dialog = useRef();
  const startTime = useRef();
  const [timerStarted, setTimerStarted] = useState(false);
  const [result, setResult] = useState(null);
  const [timeRemaining, setTimeRemaining] = useState(null);

  useEffect(() => {
    return () => clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    if (result && dialog.current && !dialog.current.open) {
      dialog.current.showModal();
    }
  }, [result]);

  function handleStart() {
    if (timerStarted) {
      return;
    }

    setResult(null);
    setTimeRemaining(null);
    setTimerStarted(true);
    startTime.current = performance.now();

    timer.current = setTimeout(() => {
      setTimerStarted(false);
      setTimeRemaining(0);
      setResult("lost");
    }, targetTime * 1000);
  }

  function handleStop() {
    clearTimeout(timer.current);

    const elapsedTime = (performance.now() - startTime.current) / 1000;
    const remainingTime = targetTime - elapsedTime;

    setTimerStarted(false);
    setTimeRemaining(Math.max(0, remainingTime));
    setResult(remainingTime <= 0 ? "lost" : "won");
  }

  function handleClose() {
    setResult(null);
    setTimeRemaining(null);
  }

  return (
    <>
      <ResultModal
        ref={dialog}
        targetTime={targetTime}
        result={result}
        timeRemaining={timeRemaining}
        onClose={handleClose}
      />
      <section className="challenge">
        <h2>{title}</h2>
        <p className="challenge-time">
          {targetTime} second{targetTime > 1 ? "s" : ""}
        </p>
        <p>
          <button onClick={timerStarted ? handleStop : handleStart}>
            {timerStarted ? "Stop" : "Start"} Challenge
          </button>
        </p>
        <p className={timerStarted ? "active" : "undefined"}>
          {timerStarted ? "Time is running..." : "Timer inactive"}
        </p>
      </section>
    </>
  );
}
