import { IonCard, IonCardContent ,IonButton, IonCol, IonGrid, IonRow, IonAlert} from '@ionic/react';
import { useRef, useState } from 'react';

const Kalkulator: React.FC = () => {
     const [wyswietlacz, setWyswietlacz] = useState<string>('') ;
     const [dzialanie, SetDzialanie] = useState<string | null>(null) ;
     const [ostatniaCyfra,setOstatniaCyfra] = useState<string | null>(null) ;
     const [pokazAlert, setPokazAlert] = useState(false);


    const oblicz = () => {
        if (dzialanie === null || ostatniaCyfra === null) return;

        const a = parseFloat(ostatniaCyfra);
        const b = parseFloat(wyswietlacz);
        let wynik = 0;

        switch (dzialanie) {
            case '+': wynik = a + b; break;
            case '−': wynik = a - b; break;
            case '×': wynik = a * b; break;
            case '÷':
                if (b === 0) {
                   // setWyswietlacz('Nie można dzielić przez zero');
                    setPokazAlert(true)
                    SetDzialanie(null);
                    setOstatniaCyfra(null);
                    return;
                }
                wynik = a / b;
                break;
        }

        setWyswietlacz(String(parseFloat(wynik.toFixed(10))));
        SetDzialanie(null);
        setOstatniaCyfra(null);
    };

    const wybierzDzialanie = (znak: string) => {
        setOstatniaCyfra(wyswietlacz);
        SetDzialanie(znak);
        setWyswietlacz('');
    };

    const wyczysc = () => {
        setWyswietlacz('');
        SetDzialanie(null);
        setOstatniaCyfra(null);
    };

    const wstawLiczbe = (liczba:string) => {
        if (liczba === '.' && wyswietlacz.includes('.')) return;
        setWyswietlacz(wyswietlacz + liczba);
    };


 return (
 <IonCard>
    <IonCardContent>
       {wyswietlacz && <h1> {wyswietlacz} </h1> }
       <IonGrid>
        <IonRow>
            <IonCol>
                <IonButton  onClick={() => wstawLiczbe('7')} >7</IonButton>
            </IonCol>
            <IonCol>
                <IonButton  onClick={() => wstawLiczbe('8')} >8</IonButton>
            </IonCol>
            <IonCol>
                <IonButton   onClick={() => wstawLiczbe('9')}>9</IonButton>
            </IonCol>
            <IonCol>
                <IonButton  onClick={() => wybierzDzialanie('÷')} >÷</IonButton>
            </IonCol>
        </IonRow>
        <IonRow>
            <IonCol>
                <IonButton  onClick={() => wstawLiczbe('4')} >4</IonButton>
            </IonCol>
            <IonCol>
                <IonButton  onClick={() => wstawLiczbe('5')} >5</IonButton>
            </IonCol>
            <IonCol>
                <IonButton  onClick={() => wstawLiczbe('6')} >6</IonButton>
            </IonCol>
            <IonCol>
                <IonButton  onClick={() => wybierzDzialanie('×')}>×</IonButton>
            </IonCol>
        </IonRow>
        <IonRow>
            <IonCol>
                <IonButton  onClick={() => wstawLiczbe('1')} >1</IonButton>
            </IonCol>
            <IonCol>
                <IonButton  onClick={() => wstawLiczbe('2')}>2</IonButton>
            </IonCol>
            <IonCol>
                <IonButton  onClick={() => wstawLiczbe('3')} >3</IonButton>
            </IonCol>
            <IonCol>
                <IonButton  onClick={() => wybierzDzialanie('−')} >−</IonButton>
            </IonCol>
        </IonRow>
        <IonRow>
             <IonCol>
                <IonButton onClick={wyczysc}>C</IonButton>
            </IonCol>
            <IonCol>
                <IonButton onClick={() => wstawLiczbe('0')} >0</IonButton>
            </IonCol>
            <IonCol>
                <IonButton onClick={() => wstawLiczbe('.')}>.</IonButton>
            </IonCol>
            <IonCol>
                <IonButton  onClick={() => wybierzDzialanie('+')}>+</IonButton>
            </IonCol>
        </IonRow>
        <IonRow>
             <IonCol  className="ion-text-center">
                <IonButton onClick={() =>oblicz()} >=</IonButton>
            </IonCol>
        </IonRow>
       </IonGrid>
       <IonAlert
            isOpen={pokazAlert}
            header="Błąd"
            message="Nie można dzielić przez zero"
            buttons={['OK']}
            onDidDismiss={() => setPokazAlert(false)}
            />
    </IonCardContent>
 </IonCard>
 );
};
export default Kalkulator;
