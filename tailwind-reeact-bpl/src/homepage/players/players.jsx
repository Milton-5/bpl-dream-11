import { use } from 'react'
import AvailablePlayers from '../../components/AvailablePlayers/AvailablePlayers.jsx'
const Players = ({ playersPromise }) => {
  const players = use(playersPromise)
  return (
    <div className='container mx-auto'>
      Players: {players.length}
      <AvailablePlayers Players={players} />
    </div>
  );
};

export default Players;