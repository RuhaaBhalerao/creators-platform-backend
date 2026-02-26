import { useState } from "react";

function ConnectionTest() {
  const [message, setMessage] = useState("");

  const testConnection = async () => {
    try {
      const res = await fetch("/api/test");
      const data = await res.json();
      setMessage(data.message);
    } catch (error) {
         console.error(error);
      setMessage("Connection failed ❌");
    }
  };

  return (
    <div>
      <button onClick={testConnection}>Test Backend Connection</button>
      <p>{message}</p>
    </div>
  );
}

export default ConnectionTest;