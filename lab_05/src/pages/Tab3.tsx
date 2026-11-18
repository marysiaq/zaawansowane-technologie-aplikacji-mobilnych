import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import '@ionic/react/css/ionic-swiper.css';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar,IonGrid, IonRow, IonCol,IonButton } from '@ionic/react';

import ExploreContainer from '../components/ExploreContainer';
import './Tab3.css';

const Tab3: React.FC = () => {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [disablePrev, setDisablePrev] = useState(true);
  const [disableNext, setDisableNext] = useState(false);
  const slideChange = (s: SwiperType) => {
   setDisablePrev(s.isBeginning);
   setDisableNext(s.isEnd);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Tab 3</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Tab 3</IonTitle>
          </IonToolbar>
        </IonHeader>
        <Swiper className="slajdy" initialSlide={0} speed={300} onSwiper={setSwiper}
          onSlideChange={slideChange}>
          <SwiperSlide>Slajd 1</SwiperSlide>
          <SwiperSlide>Slajd 2</SwiperSlide>
          <SwiperSlide>Slajd 3</SwiperSlide>
        </Swiper>
        <IonGrid>
          <IonRow>
            <IonCol>
              <IonButton expand="block"  disabled={disablePrev} onClick={() =>swiper?.slidePrev()}>PREV</IonButton>
            </IonCol>
            <IonCol>
               <IonButton expand="block"  disabled={disableNext} onClick={() =>swiper?.slideNext()}>NEXT</IonButton>
            </IonCol>
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default Tab3;
