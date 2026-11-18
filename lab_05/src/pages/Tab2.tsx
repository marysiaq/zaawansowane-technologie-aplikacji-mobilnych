import { useState } from 'react';
import {
 IonContent, IonHeader, IonInfiniteScroll, IonInfiniteScrollContent,
 IonItem, IonLabel, IonList, IonPage, IonTitle, IonToolbar, useIonToast,
} from '@ionic/react';

import ExploreContainer from '../components/ExploreContainer';
import './Tab2.css';
function czyPierwsza  (n: number): boolean  {
    if (n < 2) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if(n % i == 0) return false;
    }
    return true;
  }

  function kolejnePierwsze  (od: number, ile: number): number[]  {
      let  i = 0;
      let j = od;
      let kolejne:any[] = [];
      while(i<ile){
          j++;
          if(czyPierwsza(j)){
            i++;
            kolejne.push(j);

          }
      }
    return kolejne;
  }
const Tab2: React.FC = () => {
  const [liczby, setLiczby] = useState<number[]>(kolejnePierwsze(2, 30));
  const [present] = useIonToast();
  const dodaj = () => {
  const ostatnia = liczby[liczby.length - 1];
  const nowe = kolejnePierwsze( liczby[liczby.length - 1], 20);
   setLiczby([...liczby, ...nowe]);
   present({ message: `Załadowano liczby do ${nowe[nowe.length - 1]}`, duration: 1500,
   position: 'top' });
 };


  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Tab 2</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Tab 2</IonTitle>
          </IonToolbar>
        </IonHeader>
          <IonList>
            {liczby.map((liczba, i) => (
            <IonItem key={liczba}>
              <IonLabel>{i + 1}. {liczba}</IonLabel>
            </IonItem>
            ))}
          </IonList>
          <IonInfiniteScroll
            onIonInfinite={(ev) => {
            dodaj();
             ev.target.complete();
             }}
            >
            <IonInfiniteScrollContent loadingText="Liczę kolejne liczby..." />
          </IonInfiniteScroll>      
      </IonContent>
    </IonPage>
  );
};

export default Tab2;
