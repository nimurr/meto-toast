import React, { useState, useEffect } from "react";
import "./style.css";

let toastCallback = () => { };

export function MetoToast() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    toastCallback = setMessage;
    return () => {
      toastCallback = () => { };
    };
  }, []);

  if (!message) return null;

  return <div className="toast">{message}</div>;
}

export function metoToast(msg) {
  toastCallback(msg);
}
