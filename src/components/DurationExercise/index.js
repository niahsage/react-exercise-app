import React, { useEffect, useRef, useState } from "react";

function pad2(n) {
  return String(n).padStart(2, "0");
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${pad2(minutes)}:${pad2(seconds)}`; // 00:00 format
}

export default function DurationExercise({ name, onBack }) {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [running]);

  const start = () => setRunning(true);
  const stop = () => setRunning(false);

  const reset = () => {
    setRunning(false);
    setSeconds(0);
  };

  return (
    <div>
      <h1>{name}</h1>

      <p>
        Time: <strong>{formatTime(seconds)}</strong>
      </p>

      {!running ? (
        <button onClick={start}>Start</button>
      ) : (
        <button onClick={stop}>Stop</button>
      )}{" "}
      <button onClick={reset}>Reset</button>

      <div style={{ marginTop: "12px" }}>
        <button onClick={onBack}>Back</button>
      </div>
    </div>
  );
}
