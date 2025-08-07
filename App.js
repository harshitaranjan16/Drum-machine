import React, { useState, useEffect } from "react";
import DrumPad from "./drum";
import { soundBank } from "./sound";
import "./index.css";

function App() {
  const [display, setDisplay] = useState("");

  const playSound = (key, id) => {
    const audio = document.getElementById(key);
    if (audio) {
      audio.currentTime = 0;
      audio.play();
      setDisplay(id);
    }
  };

  const handleKeyPress = (e) => {
    const sound = soundBank.find((s) => s.keyCode === e.keyCode);
    if (sound) {
      playSound(sound.keyTrigger, sound.id);
    }
  };

  useEffect(() => {
    document.addEventListener("keydown", handleKeyPress);
    return () => {
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, []);

  return (
    <div id="drum-machine">
      <div id="display">{display}</div>
      <div className="pad-bank">
        {soundBank.map((sound) => (
          <DrumPad
            key={sound.keyTrigger}
            keyTrigger={sound.keyTrigger}
            id={sound.id}
            url={sound.url}
            playSound={playSound}
          />
        ))}
      </div>
    </div>
  );
}