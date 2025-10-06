import React, { useState, useEffect } from "react";

const Hakulomake = () => {
  const [hakuehto, setHakuehto] = useState("");
  const [data, setData] = useState(null);

  useEffect(() => {
    console.log("hakuehto muuttui:", hakuehto); //näytetään aina kun hakuehtoa muutetaan
  }, [hakuehto]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    let response = "";
    try {
      const url = `http://localhost:3000/words/${hakuehto}`;
      //const url = `http://localhost:3000/words`;
      response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const vastaus = await response.json();
      setData(vastaus);
      if (response.ok) {
        console.log("sana löytyi:", vastaus);
      } else {
        console.log("sanaa ei löytynyt. Server vastasi:", response.status);
      }
    } catch (error) {
      console.error("Tapahtui virhe:", error);
    }
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className="search">
          <div>
            <label>Hakuehto</label>
            <input
              type="text"
              id="hakuehto_id"
              value={hakuehto}
              onChange={(e) => setHakuehto(e.target.value)}
              required
            />
          </div>
        </div>
        <button type="submit">Etsi</button>
        {data && (
          <div>
            <h3>Sanan tiedot:</h3>
            {data.map((item, index) => (
              <div key={index}>
                <p>fin: {item.fin}</p>
                <p>eng: {item.eng}</p>
              </div>
            ))}
          </div>
        )}
      </form>
    </div>
  );
};

export default Hakulomake;
