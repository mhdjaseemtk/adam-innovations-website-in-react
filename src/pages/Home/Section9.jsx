import { Card, Col, Container, Row } from "react-bootstrap";
import img1 from '../../assets/Section9/img1.png';
import img3 from '../../assets/Section9/img3.png';

import '../../styles/Section9.css';

function Section9() {
    const im9 = [img1,img3,img1];

  const te9 = [
    'Ensure that your brand is consistent on every single touch point through an intuitive visual strategy Ensure that your brand is consistent on every single ',
    'Ensure that your brand is consistent on every single touch point through an intuitive visual strategy Ensure that your brand is consistent on every single ',
    'Ensure that your brand is consistent on every single touch point through an intuitive visual strategy Ensure that your brand is consistent on every single '
  
  ];
 
  const tei9 = ["Blog \u00A0\u00A0\u00A0\u00A0  7 mins read  ", 
  "Blog \u00A0\u00A0\u00A0\u00A0 7 mins read   ", 
  "Blog \u00A0\u00A0\u00A0\u00A0 7 mins read   "];


  return (
    <div className="section9">
        <h1 >Insights</h1>
        <Container>
    <Row xs={1} sm={1} md={2} lg={3}  className="g-4 card-section9">
      {im9.map((im9, klm) => (
        
        <Col key={klm}>
          <Card className="border-0 card-spacing card-section9">
            <Card.Img className="section9cardimg" variant="top" src={im9} />
            <Card.Body>
            <small className=' iconstext9' style={{color:"#000"}}>{tei9[klm]}</small>

              <Card.Text className="section9text">{te9[klm]}</Card.Text>

            </Card.Body>
          </Card>

        </Col>
      ))}
    </Row>
    </Container>
    <Row className='d-flex justify-content-center section9btnrow'>
    <button style={{ borderRadius: '0',height:"49px",minWidth:"300px" }} className='Section9btn'> &nbsp;  &nbsp; Explore all insights  &nbsp;  →</button>

    </Row>
    </div>
  )
}

export default Section9;