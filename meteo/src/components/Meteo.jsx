import { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Spinner } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import bgImage from '../assets/10467.jpg';

const Meteo = ({ searchCity }) => {
  const cities = ['Roma', 'Milano', 'Napoli', 'Torino', 'Firenze','Catanzaro'];
  const apiKey = '0969e11177b224df9ca287531e151a4d';

  const [weatherData, setWeatherData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      try {
        const citiesToSearch = searchCity ? [searchCity] : cities;

        const responses = await Promise.all(
          citiesToSearch.map((city) =>
            fetch(
              `https://api.openweathermap.org/data/2.5/weather?q=${city},IT&appid=${apiKey}&units=metric&lang=it`
            ).then((res) => res.json())
          )
        );

        const validData = responses.filter((res) => res.cod === 200);
        setWeatherData(validData);
      } catch (error) {
        console.error('Errore nel recupero dati meteo:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [searchCity]);

  if (loading) {
    return (
      <Container className="mt-5 text-center">
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  if (weatherData.length === 0) {
    return (
      <Container className="mt-5 text-center text-white">
        <h4>❌ Nessuna città trovata per "{searchCity}"</h4>
      </Container>
    );
  }

  return (
    <Container
      fluid
      className="mt-2"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        color: 'white',
      }}
    >
      <h2 className="text-center mb-4">
        {searchCity
          ? `🌍 Meteo per "${searchCity}"`
          : '🌤️ Meteo nelle Principali Città Italiane'}
      </h2>
      <Row>
        {weatherData.map((city, index) => (
          <Col key={index} xs={12} md={6} lg={4} className="mb-4">
            <Card className="text-center shadow-sm" style={{
                backgroundColor:'rgba(255,255,255,0.2)',
                backdropFilter:'blur(10px)',
                border:'1px solid rgba(255,255,255,0.3)',
                bordeRadius:'16px',
                color:'white',

            }}>
              <Card.Body>
                <Card.Title>{city.name}</Card.Title>
                <Card.Text>
                  <strong>{Math.round(city.main.temp)}°C</strong>
                  <br />
                  {city.weather[0].description}
                </Card.Text>
                <img
                  src={`https://openweathermap.org/img/wn/${city.weather[0].icon}@2x.png`}
                  alt="icona meteo"
                />
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Meteo;
