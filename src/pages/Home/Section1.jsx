
import { Row, Container, Col } from 'react-bootstrap';
import heroVideo from '../../assets/hero/hero-2.mp4';
import '../../styles/HomeStyle.css';

function Section1() {
  return (
    <section className="hero_section">
      
      <Container>
        <Row>
          <Col lg={7} className="mb-5 mb-lg-0 background_video_main">
          <video autoPlay muted loop className="background_video">
        <source src={heroVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Section1;
