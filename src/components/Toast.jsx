
import React, { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function Toast() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const show = (e) => {
      setMessage(e.detail || "Saved");
      window.setTimeout(() => setMessage(""), 2400);
    };

    window.addEventListener("hyra-toast", show);

    return () => {
      window.removeEventListener("hyra-toast", show);
    };
  }, []);

  return message ? (
    <div className="toast">
      <CheckCircle2 size={18} />
      {message}
    </div>
  ) : null;
}
