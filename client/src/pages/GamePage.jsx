import {
  useState,
  useRef
} from "react";

import api from "../api/api";

import TargetBox from "../components/TargetBox";
import Marker from "../components/Marker";
import Timer from "../components/Timer";


const imageRef = useRef();

  const [menu, setMenu] =
    useState(null);

  const [foundCharacters,
    setFoundCharacters] =
    useState([]);

  const [running] =
    useState(true);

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