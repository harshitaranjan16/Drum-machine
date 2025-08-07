import React from "react";

function DrumPad({ keyTrigger, id, url, playSound }) {
  const handleClick = () => {
    playSound(keyTrigger, id);
  };

  return (
    <div className="drum-pad" id={id} onClick={handleClick}>
      {keyTrigger}
      <audio className="clip" id={keyTrigger} src={url}></audio>
    </div>
  );
}

export default DrumPad;
