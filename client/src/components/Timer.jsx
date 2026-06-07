import { useEffect, useState } from "react";

function Timer({ running }) {
  const [seconds, setSeconds] =
    useState(0);

  useEffect(() => {
    if (!running) return;

    const interval =
      setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);

    return () =>
      clearInterval(interval);
  }, [running]);

  return (
    <h2>
      Time: {seconds}s
    </h2>
  );
}

export default Timer;