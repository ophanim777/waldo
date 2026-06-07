import {useState, useRef, useEffect } from "react";

import api from "../api/api";

import TargetBox from "../components/TargetBox";
import Marker from "../components/Marker";
import Timer from "../components/Timer";


function GamePage() {
const imageRef = useRef();

  const [menu, setMenu] =
    useState(null);

  const [foundCharacters,
    setFoundCharacters] =
    useState([]);

  const [running] =
    useState(true);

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

          setFoundCharacters(prev => [
            ...prev,
            character
          ]);

          alert(
            `${character.name} ditemukan!`
          );

        } else {

          alert("Salah lokasi");

        }

        setMenu(null);

      } catch (error) {

        console.error(error);

      }
    };

  return (
    <div>

      <Timer running={running} />

      <div className="game-container">

        <img
          ref={imageRef}
          src="/waldo.jpg"
          alt="waldo"
          className="game-image"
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

        {foundCharacters.map(char => (
          <Marker
            key={char.id}
            name={char.name}
            x={char.x}
            y={char.y}
          />
        ))}

      </div>

    </div>
  );
}

export default GamePage;