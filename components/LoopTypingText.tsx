import React, { useState, useEffect } from "react";

interface Props {
  texts: string[];
  speed?: number;        // typing speed
  eraseSpeed?: number;    // backspace speed
  delay?: number;         // pause after typing
}

const LoopTypingText: React.FC<Props> = ({
  texts,
  speed = 80,
  eraseSpeed = 40,
  delay = 1200
}) => {
  const [index, setIndex] = useState(0); // which text
  const [subIndex, setSubIndex] = useState(0); // which letter
  const [forward, setForward] = useState(true); // typing or deleting

  useEffect(() => {
    if (forward && subIndex === texts[index].length) {
      // Pause before erasing
      const timeout = setTimeout(() => setForward(false), delay);
      return () => clearTimeout(timeout);
    }

    if (!forward && subIndex === 0) {
      // Move to next text
      setForward(true);
      setIndex((prev) => (prev + 1) % texts.length);
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (forward ? 1 : -1));
    }, forward ? speed : eraseSpeed);

    return () => clearTimeout(timeout);
  }, [subIndex, forward]);

  return (
    <span className="text-blue-400 whitespace-nowrap border-r-2 border-blue-400 pr-1">
      {texts[index].substring(0, subIndex)}
    </span>
  );
};

export default LoopTypingText;
