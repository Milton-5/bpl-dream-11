import React from 'react';
import { FaUserAlt } from "react-icons/fa";
import { FiFlag } from "react-icons/fi";
const AvailablePlayers = ({ Players }) => {
    console.log(Players);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {Players.map((player) => {
            console.log(player, "player");
            return (<div className="card bg-base-100 shadow-sm">
  <figure>
    <img
      src={player.playerImage}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title"><FaUserAlt />{player.playerName}</h2>
    <div className="flex justify-between gap-2">
        <div className="flex items-center gap-2">
            <FiFlag /> 
             {player.playerCountry}
        </div>
        <button className="btn">{player.playerType}</button>
    </div>
    <div className="divider"></div>
    <h2 className=" font-bold">{player.rating}</h2>
    <div className="flex justify-between gap-4 font-bold">
        <p>{player.batingStyle}</p>
        <p className = "text-right">{player.bowlingStyle}</p>
    </div>
    <div className="card-actions justify-between">
        <p className="font-semibold">Price: ${player.price}</p>
      <button className="btn">Choose Player</button>
    </div>
  </div>
</div>
            );
})}
      
    </div>
  );
};

export default AvailablePlayers;