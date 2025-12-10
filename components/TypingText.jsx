import React, { useEffect, useState } from "react";

export default function TypingText({ text, speed = 90 }) {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayText(text.slice(0, index));
      index++;
      if (index > text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <span className="whitespace-nowrap border-r-2 border-blue-400 pr-1 animate-pulse">
      {displayText}
    </span>
  );
}
