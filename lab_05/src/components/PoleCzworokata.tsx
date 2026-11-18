import { useRef, useState } from 'react';
import { IonButton, IonCard, IonCardContent, IonInput } from '@ionic/react';

const PoleCzworokata: React.FC = () => {
  const aRef = useRef<HTMLIonInputElement>(null);
  const bRef = useRef<HTMLIonInputElement>(null);
  const cRef = useRef<HTMLIonInputElement>(null);
  const dRef = useRef<HTMLIonInputElement>(null);
  const alfaRef = useRef<HTMLIonInputElement>(null);
  const gammaRef = useRef<HTMLIonInputElement>(null);
  const [wynik, setWynik] = useState('');

  const obliczPole = () => {
    const a = Number(aRef.current?.value);
    const b = Number(bRef.current?.value);
    const c = Number(cRef.current?.value);
    const d = Number(dRef.current?.value);
    const alfa = Number(alfaRef.current?.value);
    const gamma = Number(gammaRef.current?.value);

    if (
      ![a, b, c, d, alfa, gamma].every(Number.isFinite) ||
      [a, b, c, d].some((bok) => bok <= 0) ||
      alfa <= 0 || alfa >= 360 || gamma <= 0 || gamma >= 360
    ) {
      setWynik('Wpisz dodatnie boki i kąty z przedziału (0°, 360°).');
      return;
    }

    const s = (a + b + c + d) / 2;
    const katWRadianach = ((alfa + gamma) / 2) * (Math.PI / 180);
    const podPierwiastkiem =
      (s - a) * (s - b) * (s - c) * (s - d) -
      a * b * c * d * Math.cos(katWRadianach) ** 2;

    if (podPierwiastkiem <= 0) {
      setWynik('Taki czworokąt nie istnieje. Sprawdź podane dane.');
      return;
    }

    setWynik(`Pole: ${Math.sqrt(podPierwiastkiem).toFixed(2)}`);
  };

  return (
    <IonCard>
      <IonCardContent>
        <h2>Pole czworokąta</h2>
        <IonInput ref={aRef} type="number" label="Bok a" labelPlacement="stacked" />
        <IonInput ref={bRef} type="number" label="Bok b" labelPlacement="stacked" />
        <IonInput ref={cRef} type="number" label="Bok c" labelPlacement="stacked" />
        <IonInput ref={dRef} type="number" label="Bok d" labelPlacement="stacked" />
        <IonInput ref={alfaRef} type="number" label="Kąt α (°)" labelPlacement="stacked" />
        <IonInput ref={gammaRef} type="number" label="Kąt γ (°)" labelPlacement="stacked" />
        <IonButton onClick={obliczPole}>Oblicz pole</IonButton>
        {wynik && <p>{wynik}</p>}
      </IonCardContent>
    </IonCard>
  );
};

export default PoleCzworokata;
