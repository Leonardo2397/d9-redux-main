// import { Row, Col, Button } from 'react-bootstrap'
// import { Link } from 'react-router-dom'
// import { useDispatch, useSelector } from 'react-redux'


// const Job = ({ data }) => {
//   const dispatch = useDispatch()
//   //ottiene la funzione per mandare azioni, serve per modificare lo stato dir edux

//    // legge la lista dei preferiti dallo store
//   const favourites = useSelector((state) => state.favourites.list)
//    // controlla se gia nei preferiti
//    // legge lo stato dei preferiti controlla se azienda scekta è gia salvata
//   const isFavourite = favourites.includes(data.company_name)

//   const handleToggleFavourite = () => {
//     if (isFavourite) {
//       dispatch ({
//         type: 'REMOVE_FROM_FAVOURITES',
//         payload: data.company_name,
//       })
//     } else {
//       dispatch({
//         type:'ADD_TO_FAVOURITES',
//         payload: data.company_name,
//       })
//     }
//   }
// return (
//     <Row
//       className="mx-0 mt-3 p-3 align-items-center"
//       style={{ border: '1px solid #00000033', borderRadius: 4 }}
//     >
//       <Col xs={3} className="d-flex flex-column">
//         <Link to={`/${data.company_name}`}>{data.company_name}</Link>
//         <Button
//           variant={isFavourite ? 'danger' : 'outline-primary'}
//           size="sm"
//           className="mt-2"
//           onClick={handleToggleFavourite}
//         >
//           {isFavourite ? '💔 Rimuovi dai preferiti' : '⭐ Aggiungi ai preferiti'}
//         </Button>
//       </Col>

//       <Col xs={9}>
//         <a href={data.url} target="_blank" rel="noreferrer">
//           {data.title}
//         </a>
//       </Col>
//     </Row>
//   )

// }

// export default Job







import { Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToFavourites, removeFromFavourites } from "../redux/actions";

const Job = ({ data }) => {
  const dispatch = useDispatch();
  const favourites = useSelector((state) => state.favourites.list);
  const isFavourite = favourites.includes(data.company_name);

  const handleToggleFavourite = () => {
    if (isFavourite) {
      dispatch(removeFromFavourites(data.company_name));
    } else {
      dispatch(addToFavourites(data.company_name));
    }
  };

  return (
    <Row
      className="mx-0 mt-3 p-3 align-items-center"
      style={{ border: "1px solid #00000033", borderRadius: 4 }}
    >
      <Col xs={3} className="d-flex flex-column">
        <Link to={`/${data.company_name}`}>{data.company_name}</Link>
        <Button
          variant={isFavourite ? "danger" : "outline-primary"}
          size="sm"
          className="mt-2"
          onClick={handleToggleFavourite}
        >
          {isFavourite ? "💔 Rimuovi dai preferiti" : "⭐ Aggiungi ai preferiti"}
        </Button>
      </Col>

      <Col xs={9}>
        <a href={data.url} target="_blank" rel="noreferrer">
          {data.title}
        </a>
      </Col>
    </Row>
  );
};

export default Job;
















