import { Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import HomeGame from "../pages/HomeGame";
import Avatar from "../pages/Avatar";
import Intro from "../pages/Intro";
import PlanetMap from "../pages/PlanetMap";
import HomeExterior from "../pages/HomeExterior";
import HouseMap from "../pages/HouseMap";
import Missions from "../pages/Missions";
import RoomMission from "../pages/RoomMission";
import Programming from "../pages/Programming";
import Victory from "../pages/Victory";

function AppRoutes() {
  return (


      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/avatar" element={<Avatar />} />

        <Route path="/intro" element={<Intro />} />

        <Route path="/planet-map" element={<PlanetMap />} />

        <Route path="/home" element={<HomeExterior />} />

        <Route path="/home-exterior" element={<HomeExterior />} />

        <Route path="/game" element={<HomeGame />} />

        <Route path="/house-map" element={<HouseMap />} />

        <Route path="/missions" element={<Missions />} />

        <Route path="/room" element={<RoomMission />} />

        <Route path="/programming" element={<Programming />} />

        <Route path="/victory" element={<Victory />} />

      </Routes>

  );
}

export default AppRoutes;