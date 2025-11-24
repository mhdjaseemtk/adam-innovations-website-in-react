
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import '../../styles/Section3Style.css';
import rocket from '../../assets/Section3/rocket.png';
import ball from '../../assets/Section3/ball.png';
import butterfly from '../../assets/Section3/butterfly.png';
import img1 from '../../assets/Section3/hello1.jpg';
import img2 from '../../assets/Section3/hello2.jpg';
import img3 from '../../assets/Section3/hello3.jpg';
import img4 from '../../assets/Section3/hello4.jpg';
import img5 from '../../assets/Section3/hello5.jpg';
import img6 from '../../assets/Section3/hello6.jpg';
import Container  from 'react-bootstrap/Container';

function Section3() {
  const images = [img1, img2, img3, img4, img5, img6];
  const titles = [
    'UI/UX • Web • ECommerce • Digital Marketing',
    'UI/UX • Web • Digital Marketing',
    'Card title',
    'UI/UX • Web',
    'Card title',
    'Card title'
  ];
  const texts = [
    'This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.',
    'This card has supporting text below as a natural lead-in to additional content.',
    'This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.',
    'This is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show that equal height action.',
    'This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.',
    'This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.'
  ];
  const ima = [butterfly, ball, rocket];
  const tit = ["Design", "Build", "Market"];
  const tex = ["learn more", "learn more", "learn more"];
  const atag = ["google.com","hellosss.com","hey.com"] 
  return (
    <section className="hero_section3">
       
      
    <div className="section3-1"  style={{overflow:'hidden'}}>
  
    

    <Row xs={2} sm={3} md={3} lg={3} xl={3}  className="g-4">
      {ima.map((ima, xdi) => (
        <Col key={xdi}>
          <Card className="border-0 card-spacing" style={{backgroundColor:"black"}}>
            <Card.Img  variant="top" src={ima}  />
            <Card.Body>
              <Card.Title className='iconstitle'>{tit[xdi]}</Card.Title>
              <Card.Text className='iconstext'><a style={{color:"#ffffc9" ,textDecoration:'none'}} href={atag[xdi]}>{tex[xdi]}</a></Card.Text>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  
    </div>
    <div className="section3-2 " style={{overflow:'hidden'}}>
    <h1>Case Studies</h1>
    <Container>
    <Row xs={1} sm={1} md={2} lg={3}  className="g-4">
     
      {images.map((image, idx) => (
        <Col key={idx}>
          <Card className="border-0  ">
            <Card.Img variant="top" src={image} />
            <Card.Body>
              <Card.Title  >{titles[idx]}</Card.Title>
              <Card.Text>{texts[idx]}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
    </Container>
   
    <Row className="d-flex justify-content-center border-0">
      
    <button style={{ borderRadius: '0',height:"49px",width:"300px" }} className='Section3btn'> &nbsp;  &nbsp; View all works &nbsp;  →</button>
    </Row>
 
  

    </div>
   
  
    </section>
  );
}

export default Section3;
