# Vue con ts e jsx tutorial

Ciao Cip, ti metto in questa repo del codice commentato di vue con i vari casi ed esempi, useró sia la sintassi ts normale che la sintassi jsx (tsx nello specifico usando typescript)

## Installazione

Entri nella cartella di progetto generale ed esegui i seguenti comandi (é necessario avere node e npm installati)

1. Installazione Vue

```bash
npm create vue@latest
```

2. Dai il nome alla cartella

3. Selezioni quello che vuoi muovendoti seguendo le istruzioni nel terminale 
(Io uso sempre Typescript, JSX, Router, Pinia, Eslint, Prettier e DevTools)

4. Esegui il seguente comando per entrare nel progetto, instalare dipendenze e avviarlo

```bash
cd nomeProgetto && npm i && npm run dev
```

5. Io per praticitá ed abitudine negli esempi useró moldo tailwindcss per il css e vuetify per i componenti 
(Le installazioni sono progressive e devono essere svolte in questo preciso ordine e nelle varie documentazioni devi saltare eventuali passaggi che giá hai)

- https://tailwindcss.com/docs/installation/using-vite
(Punti 2-3-4)

- https://vuetifyjs.com/en/getting-started/installation/#existing-projects
(preferisco farlo da qua in quanto hai una migliore impostazione di vue se installi prima vue indipendentemente e poi vuetify, non é detto che sará sempre cosi in futuro)

## Utilizzo

Il codice é stato pensato per essere usato tramite devtools, in modo tale da farti portare al componente specifico e vederne la sua interazione,

## Note

1. Graficamente é noto un bug per il quale vuetify ed altre librerie di componenti per framework hanno incopatibilitá con alcune classi tailwind in quanto prioritari, per cui dato che ogni classe tailwind puó essere scritta in versione ! important con !classe alcune volte le trovi cosi per quello.

2. Alcuni piccoli componenti te li ho messi in tsx per farti vedere quella funzionalitá molto avanzata, in aziende piccole e con staff poco specializzato non conviene usarle in quanto se non si é molto verticali sul frontend aumenta la complessitá senza un vantaggio a mio avviso valido. TSX su Vue tendenzialmente si usa poco essendo una feature core di React ma ne puoi trovare, a me personalmente non dispiace

