import { Card, Col, Container, Row } from "react-bootstrap";
import Application_and_Dashboard from '../../assets/Section4/Devops_consulting.png';
import Branding from '../../assets/Section4/Branding.png';
import Devops_consulting from '../../assets/Section4/Devops_consulting.png';
import UI_UX_Design from '../../assets/Section4/UI_UX_Design.png';
import Web_applicaction from '../../assets/Section4/Web_applicaction.png';
import Ecommerce from '../../assets/Section4/Ecommerce.png';

import '../../styles/Section5.css';

function Section5() {
    const im = [Application_and_Dashboard, Branding, Devops_consulting, Ecommerce, UI_UX_Design, Web_applicaction];
  const ti = [
    'Branding',
    'UI/UX Design',
    'E-commerce',
    'Web App Development',
    'Mobil App Development',
    'DevOps Consultind'
  ];
  const te = [
    'Ensure that your brand is consistent on every single touch point through an intuitive visual strategy',
    'Embracing UI/UX in crafting seamless experiences, keeping up with efficiency and elegance.',
    'Bridge the gap between your storefront and customer with our strategic e-commerce solutions.',
    'Dive into the realm of intuitive web applications exclusively tailored to gift an immersive digital',
    'From enterprise to consumer apps that are specifically tailored to meet your business needs',
    'Streamline software development processes and enhance the overall reliability of software delivery.'
  ];
  const tei = ["learn more  \u00A0  →", "learn more \u00A0  →", "learn more \u00A0  →"];
  const atagsection5 = ["google.com","hellosss.com","hey.com"]

  return (
    <div className="section5">
        <h1 >Services</h1>
        <Container>
    <Row xs={1} sm={1} md={2} lg={3}  className="g-4">
      {im.map((im, jsx) => (
        
        <Col key={jsx}>
          <Card className="border-0 card-spacing card-section5">
            <Card.Img className="section5cardimg" variant="top" src={im} />
            <Card.Body>
              <Card.Title style={{fontSize:"2rem" ,fontWeight:"340"}} className="section5title"  >{ti[jsx]}</Card.Title>
              <Card.Text className="section5text">{te[jsx]}</Card.Text>
              <Card.Text className='iconstext'><a style={{color:"#000" ,textDecoration:'none'}} href={atagsection5[jsx]}>{tei[jsx]}</a></Card.Text>

            </Card.Body>
          </Card>

        </Col>
      ))}
    </Row>
    </Container>
    <Row className='d-flex justify-content-center section5btnrow'>
    <button style={{ borderRadius: '0',height:"49px",width:"300px" }} className='Section5btn'> &nbsp;  &nbsp; View all works &nbsp;  →</button>

    </Row>
    </div>
  )
}

export default Section5;