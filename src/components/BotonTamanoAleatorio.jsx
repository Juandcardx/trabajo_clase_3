import { usePerfil } from '../context/PerfilContext';

function BotonTamanoAleatorio() {
  const { actualizarPerfil } = usePerfil();

  const cambiarTamanoAleatorio = () => {
    const min = 70;
    const max = 200;
    const nuevoTamano = Math.floor(Math.random() * (max - min + 1)) + min;
    actualizarPerfil({ imageSize: nuevoTamano });
  };

  return (
    <button onClick={cambiarTamanoAleatorio}>
      Tamaño Aleatorio (70px - 200px)
    </button>
  );
}

export default BotonTamanoAleatorio;