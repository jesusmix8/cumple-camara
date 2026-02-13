import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);

  const shutterSound = useRef(null);
  const birthdaySound = useRef(null);

  const start = () => {
    // Crear audio DESPUÉS del toque (clave iOS)
    shutterSound.current = new Audio("/src/assets/shutter.mp3");
    birthdaySound.current = new Audio("/src/assets/birthday.mp3");

    shutterSound.current.volume = 1;
    birthdaySound.current.volume = 1;

    setStarted(true);
  };

  useEffect(() => {
    if (!started) return;

    setTimeout(() => setStep(1), 2000);

    setTimeout(() => {
      shutterSound.current.play();
      setStep(2);
    }, 3000);

    setTimeout(() => setStep(3), 4200);

    setTimeout(() => {
      birthdaySound.current.play();
      setStep(4);
    }, 4500);
  }, [started]);

  // Pantalla inicial SOLO para desbloquear audio
  if (!started) {
    return (
      <div className="container" onClick={start}>
        <p className="hint">Toca la pantalla para comenzar.</p>
        <p className="hint">Manten el volumen activado .</p>

      </div>
    );
  }

  return (
    <div className="container">
      {step <= 2 && (
       <>
    <img
      src="/src/assets/camera.png"
      className={`camera ${step >= 0 ? "camera-enter" : ""}`}
    />
    {step >= 1 && (
      <p className="hint">Déjame tomarte una foto</p>
    )}
  </>
)}
      {step === 2 && <div className="flash" />}

      {step >= 3 && (
        <img
          src="/src/assets/photo.jpg"
          className={`photo ${step >= 3 ? "show" : ""}`}
        />
      )}

      {step === 4 && (
        <div className="final-message">
          <h1 className="submessage">¡Feliz Cumpleaños!</h1>
          <p className="submessage">Por fin cumples algo!</p>
          <p className="submessage">Vas con nada</p>
        </div>
      )}
    </div>
  );
}

export default App;
