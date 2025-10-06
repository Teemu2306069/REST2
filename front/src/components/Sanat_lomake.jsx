import React, { useState } from "react";

const Sanat_lomake = () => {
  const [fin, setFin] = useState("");
  const [eng, setEng] = useState("");
  const [message, setMessage] = useState(""); // For displaying success or error messages

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newSana = { fin, eng };

    try {
      const response = await fetch("http://localhost:3000/words", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newSana),
      });

      if (response.ok) {
        setMessage("Lisäys onnistui!");
        setFin("");
        setEng("");
      } else {
        setMessage(
          "Ei saatu lisättyä sanaa. Server vastasi: " + response.status
        );
      }
    } catch (error) {
      setMessage("Tapahtui virhe: " + error.message);
      return;
    }
  }; //submit lopetetaan
  return (
    <>
      <h1>Sanakirjaan lisäys</h1>
      <form onSubmit={handleSubmit}>
        <>
          <label>fin:</label>
          <input
            type="text"
            id="fin"
            onChange={(e) => setFin(e.target.value)}
            required
          />
        </>
        <>
          <label>eng:</label>
          <input
            type="text"
            id="eng"
            onChange={(e) => setEng(e.target.value)}
            required
          />
        </>
        <button type="submit">Lisää sana</button>
      </form>
      {message && <p>{message}</p>}
    </>
  );
};

export default Sanat_lomake;
