import './App.css'
import Navbar from './components/Navbar/Navbar'
import Banner from './homepage/Banner/Banner'
import Players from './homepage/players/players.jsx'
import { Suspense } from 'react'


const fetchPlayer = async () => {
  const res = await fetch("/data.json")
  return res.json() ;

}


function App() {
  const playersPromise = fetchPlayer();
 
  return ( 
  <>
  <Navbar/>
  <Banner/>
  <Suspense fallback={<span className='loading loading-spinner loading-xl'></span>}>
  <Players playersPromise={playersPromise}/>
  </Suspense>
  </>
   
  );
}

export default App
