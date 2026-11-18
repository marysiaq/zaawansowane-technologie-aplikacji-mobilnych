import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar,IonItem, IonThumbnail, IonLabel, IonList } from '@ionic/react';

import ExploreContainer from '../components/ExploreContainer';
import './Tab1.css';

const Tab1: React.FC = () => {
  type Item = {
    src: string;
    text: string;
  };
  const items: Item[] = [
    { src: '/img/chmury.jpg', text: 'Chmury' },
    { src: '/img/okno.jpg', text: 'Okno' },
    { src: '/img/pies.jpg', text: 'Pies' },
    { src: '/img/woda.jpg', text: 'Woda' }
  ];
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Obrazki</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Obrazki</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonList>
          {items.map((image) => (
          <IonItem key={image.src}>
            <IonThumbnail slot="start">
              <img src={image.src} alt={image.text} loading="lazy" />
            </IonThumbnail>
            <IonLabel>{image.text}</IonLabel>
          </IonItem>
          ))}
        </IonList>

      </IonContent>
    </IonPage>
  );
};

export default Tab1;
