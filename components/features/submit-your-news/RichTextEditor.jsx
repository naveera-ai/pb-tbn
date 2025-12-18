import React, { useRef, useState, useEffect } from "react";
import "./RichTextEditor.css";

const RichTextEditor = ({ value, onChange, placeholder }) => {
  const editorRef = useRef(null);
  const [isFocused, setIsFocused] = useState(false);

  const handleCommand = (command) => {
    document.execCommand(command, false, null);
    // Update value after command
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const handleInput = (e) => {
    onChange(e.currentTarget.innerHTML);
  };

  const handleBlur = (e) => {
    setIsFocused(false);
    onChange(e.currentTarget.innerHTML);
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  // Set initial value or when value changes from outside (not from typing)
  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value || "";
    }
    // eslint-disable-next-line
  }, [value]);

  return (
    <div className={`rte-container${isFocused ? " rte-focused" : ""}`}>
      <div className="rte-toolbar">
        <button
          type="button"
          className="rte-btn"
          aria-label="Bold"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => handleCommand("bold")}>
          <b>B</b>
        </button>
        <button
          type="button"
          className="rte-btn"
          aria-label="Italic"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => handleCommand("italic")}>
          <i>I</i>
        </button>
      </div>
      <div
        className="rte-editor"
        ref={editorRef}
        contentEditable
        spellCheck={true}
        tabIndex={0}
        onInput={handleInput}
        onBlur={handleBlur}
        onFocus={handleFocus}
        data-placeholder={placeholder}
        role="textbox"
        aria-multiline="true"
      />
    </div>
  );
};

export default RichTextEditor;
