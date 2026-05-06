"use client";
import { useState } from "react";

export default function ContactForm() {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const sendData = async () => {
    await fetch("https://script.google.com/macros/s/AKfycbx7BRESibJn-re3w2-6TDWHL1Lj6rGpncidfnRCMrfvyErpNIH6uDrq9QeElhvoT9Fx/exec", {
      method: "POST",
      body: JSON.stringify({
        nom,
        email,
        message,
      }),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // empêche le refresh

    sendData();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nom"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <textarea
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button type="submit">Envoyer</button>
    </form>
  );
}