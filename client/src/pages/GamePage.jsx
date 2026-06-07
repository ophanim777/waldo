import {useState, useRef, useEffect } from "react";

import api from "../api/api";

import TargetBox from "../components/TargetBox";
import Marker from "../components/Marker";
import Timer from "../components/Timer";
import Leaderboard from "../components/Leaderboard";


function GamePage() {
const imageRef = useRef();

  const [menu, setMenu] =
    useState(null);

  const [foundCharacters,
    setFoundCharacters] =
    useState([]);

  const [running] =
    useState(true);

    const [playerName,
  setPlayerName] =
  useState("");

    const [gameId, setGameId] = useState(null);

    const totalCharacters = 3;

    const [finished, setFinished] =
  useState(false);

const [finalTime, setFinalTime] =
  useState(null);

    useEffect(() => {
  const startGame = async () => {
    try {
      const response =
        await api.post("/game/start");

      setGameId(response.data.id);

      console.log(
        "Game dimulai:",
        response.data.id
      );
    } catch (error) {
      console.error(error);
    }
  };

  startGame();
}, []);

     const handleImageClick = (e) => {

    const rect =
      imageRef.current.getBoundingClientRect();

    const clickX =
      e.clientX - rect.left;

    const clickY =
      e.clientY - rect.top;

    const percentX =
      (clickX / rect.width) * 100;

    const percentY =
      (clickY / rect.height) * 100;

    setMenu({
      pixelX: clickX,
      pixelY: clickY,
      percentX,
      percentY
    });
  };



 const handleCharacterSelect =
  async (characterName) => {

    try {

      const response =
        await api.post(
          "/game/validate",
          {
            characterName,
            x: menu.percentX,
            y: menu.percentY
          }
        );

      if (response.data.success) {

        const character =
          response.data.character;

        setFoundCharacters(prev => {

  const alreadyFound =
    prev.some(
      c => c.id === character.id
    );

  if (alreadyFound) {
    return prev;
  }

  const updated = [
    ...prev,
    character
  ];

  if (
    updated.length === totalCharacters
  ) {
    finishGame();
  }

  return updated;
});

        alert(
          `${character.name} ditemukan!`
        );

      } else {

        alert(
          "Salah lokasi!"
        );

      }

      setMenu(null);

    } catch (error) {

      console.error(error);

      alert(
        "Terjadi kesalahan saat validasi karakter"
      );

    }
  };

const finishGame = async () => {

  const response =
    await api.post(
      "/game/finish",
      {
        gameId
      }
    );

  setFinished(true);

  setFinalTime(
    response.data.time
  );
};

const saveScore =
  async () => {

    await api.post(
      "/scores",
      {
        playerName,
        time: finalTime,
        imageId: 1
      }
    );

    alert(
      "Score berhasil disimpan"
    );

    window.location.reload();
};


{
  finished && (

    <div className="modal">

      <div className="modal-content">

        <h2>
          Game Finished
        </h2>

        <p>
          Time: {finalTime}s
        </p>

        <input
          type="text"
          placeholder="Nama"
          value={playerName}
          onChange={(e) =>
            setPlayerName(
              e.target.value
            )
          }
        />

        <button
          onClick={saveScore}
        >
          Save Score
        </button>

      </div>

    </div>

  )
}


return (
  <div>

    <Timer running={running} />

    <img
      ref={imageRef}
      src="/images/waldo.jpg"
      alt="Waldo"
      onClick={handleImageClick}
    />

    {menu && (
      <TargetBox
        x={menu.pixelX}
        y={menu.pixelY}
        onSelect={
          handleCharacterSelect
        }
      />
    )}

    {foundCharacters.map(
      (character) => (
        <Marker
          key={character.id}
          x={character.x}
          y={character.y}
          name={character.name}
        />
      )
    )}

    {finished && (
      <div>
        Selesai!

        Waktu:
        {" "}
        {finalTime}
        {" "}
        detik
      </div>
    )}

  </div>
);

}

export default GamePage;