import { Container, Row } from 'react-bootstrap'
import '../../styles/Section4.css'
import video from '../../assets/Section4/rotatevideo.mp4'

function Section4() {
  return (
    <div className='section4'>
      <Container >
        <Row className='d-flex justify-content-center'>
        <video autoPlay muted loop className="rotatevideo">
        <source src={video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

        </Row>
        <Row className='d-flex justify-content-center'>
          <h1>Our Story</h1>
          <p>In a world brimming with possibilities, we sprouted, 
            seizing our destiny to create an extraordinary narrative 
            - a tale that
             encapsulates laughter, tears, challenges, and triumphs.</p>
             <button style={{ borderRadius: '0',height:"49px",width:"300px" }} className='Section4btn'> &nbsp;  &nbsp; View all works &nbsp;  →</button>

        </Row>
 
      </Container>
    </div>
  )
}

export default Section4