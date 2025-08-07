// // reduz lavora tramite azioni (ossia oggetti formati da un type e un payload)
// // queste azioni vanno a modificare lo stato globale attraverso funzioni chiamate REDUCER

// // questo file gestirà la logica permettendo di aggiungere o togliere dai preferiti

// // stato iniziale array vuoto
// // redux necessita uno stato iniziale per sapere cosa restituire
// // al primo avvio del reducer
// const initialState = {
//   list: [], // array che conterrà le aziende
// };

// const favouritesReducer = (state = initialState, action) => {
//   // funzione reducer che ad ogni dispatch di un azione riceve lo stato attuale (state)
//   // riceve un azione (action) e decide cosa restituire come nuovo stato
//   // il pattern ...spread copia e aggiorna lo stato senza mai modificarlo direttamente
//   switch (action.type) {
//     // switch controlla il tipo di azione inviate e in base al type esegue una logica
//     case "ADD_TO_FAVOURITES":
//       if (!state.list.includes(action.payload)) {
//         return {
//           ...state,
//           list: [...state.list, action.payload],
//         };
//       }
//       return state;
//     // se riceviamo l azione add to favourites aggiunge l azienda ai preferiti
//     // se non è gia inserita nei preferiti
//     // verifica se action.payload (payload= nome azienda in qiuesto caso) è gia nella lista
//     // includes() controlla che non ci siano duplicati nella lista

//     case "REMOVE_FROM_FAVOURITES":
//       return {
//         ...state,
//         list: state.list.filter((company) => company !== action.payload),
//       };
//     // Usa filter() per rimuovere l’azienda specificata dal payload
//     //  Ritorna un nuovo array con solo le aziende diverse da quella indicata
//     default: // ritorna lo stato invariato
//       return state;
//   }
// };

// export default favouritesReducer;

import { ADD_TO_FAVOURITES, REMOVE_FROM_FAVOURITES } from "../actionTypes";

const initialState = {
  list: [],
};

const favouritesReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TO_FAVOURITES:
      if (!state.list.includes(action.payload)) {
        return {
          ...state,
          list: [...state.list, action.payload],
        };
      }
      return state;

    case REMOVE_FROM_FAVOURITES:
      return {
        ...state,
        list: state.list.filter((company) => company !== action.payload),
      };

    default:
      return state;
  }
};

export default favouritesReducer;
