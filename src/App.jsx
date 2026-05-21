import './App.css'
import Titulo from './components/Titulo'
import Boton from './components/Boton'
import Profile from './components/Profile'
import MisDatos from './components/MisDatos'
import BotonTamanoAleatorio from './components/BotonTamanoAleatorio'
import BotonRollPersonaje from './components/BotonRollPersonaje'
import { useState } from 'react'
import { PerfilProvider } from './context/PerfilContext'

function App() {
  const logeado = true
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <>
      <PerfilProvider>
        <div>
          <Titulo></Titulo>
          <Profile></Profile>
          <Boton count={count} onClick={handleClick}></Boton>
          <Boton count={count} onClick={handleClick}></Boton>
          <br/>
          <BotonTamanoAleatorio></BotonTamanoAleatorio>
          <br/>
          <BotonRollPersonaje></BotonRollPersonaje>
          <div>
            {logeado && <MisDatos />}
          </div>
        </div>
      </PerfilProvider>
    </>
  )
}

export default App