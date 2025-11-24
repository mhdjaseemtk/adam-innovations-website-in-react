import { Row, Container } from 'react-bootstrap';

import '../../styles/Section2Style.css';
import '../../styles/Section3Style.css';

function Section2() {
  return (
    <section className="hero_section2">
      <Container className='scroll-reveal'>
      <blockquote className="blockquote mb-0">
        <Row>
          <p className="line1"><span className='lineone'>{' '}Power up your social proof and boost up your sales{' '}</span></p>
        </Row>
        <Row>
          <p className='line2'><span className='linetwo'>{' '}Build trust and increase sales for your business{' '}</span></p>
        </Row>
        <Row>
          <p className='line3'><span>{' '}Adam Innovations is an Exemplar of Website{' '}</span></p>
        </Row>
        <Row>
          <p className='line4'><span>{' '} Development & Digital Marketing!… Ensuring the{' '}</span></p>
        </Row>

        </blockquote>
      </Container>

    </section>
  );
}

export default Section2;


