import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { Container, Row, Col } from 'react-bootstrap'

const FavouritesPage = () => {
  // Leggiamo la lista di aziende preferite dallo store Redux
  const favourites = useSelector((state) => state.favourites.list)

  return (
    <Container className="mt-4">
      <Row>
        <Col>
          <h2>⭐ Aziende Preferite</h2>

          {favourites.length === 0 ? (
            <p>Nessuna azienda è stata aggiunta ai preferiti.</p>
          ) : (
            <ul>
              {favourites.map((company) => (
                <li key={company}>
                  <Link to={`/${company}`}>{company}</Link>
                </li>
              ))}
            </ul>
          )}
        </Col>
      </Row>
    </Container>
  )
}

export default FavouritesPage

