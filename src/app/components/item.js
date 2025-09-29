// item.js
import { useState } from "react";

const Item = ({
  fontSize,
  text,
  boxBackgroundImage,
  index,
  overlayBg,
  onOpen,
  isShuffling,
  disabled,
}) => {
  const [open, setOpen] = useState(false);

  const handleOnOpen = (event) => {
    if (disabled) {
      event.stopPropagation();
      return;
    }
    setOpen(true);
    onOpen(event);
  };

  return (
    <div
      className={isShuffling ? "shuffling" : ""}
      style={{
        backgroundImage: `url('${boxBackgroundImage}')`,
      }}
    >
      <span style={{ fontSize: `${fontSize}` }}>{text}</span>
      <div
        onClick={handleOnOpen}
        className={`overlay ${open ? "open" : ""} ${
          disabled ? "disabled" : ""
        }`}
        style={{ backgroundImage: `url('${overlayBg}')` }}
      >
        <span>{isShuffling ? "?" : index + 1}</span>
      </div>
    </div>
  );
};

export default Item;
