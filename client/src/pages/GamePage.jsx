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