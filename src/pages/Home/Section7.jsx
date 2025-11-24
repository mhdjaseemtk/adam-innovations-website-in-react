import { Card, Col, Row } from 'react-bootstrap';
import '../../styles/Section7.css'
import img1 from '../../assets/Section7/img1.jpg'
import img2 from '../../assets/Section7/img1.jpg'
import img3 from '../../assets/Section7/img1.jpg'

function Section7() {
    const im7 = [img1,img2,img3];
    const ti7 = [
      'Retail',
      'Financial',
      'Financial'
     
    ];
    const te7 = ["LuLU Group International","Joyalukkas Exchange","Unicoin DCX"];
    const te17 = ["Lulu Group Exchange is a well-known foreign exchange offering a range of financial services in the UAE, Kuwait and Oman.",
    "Joyalukkas Exchange is a well-known foreign exchange offering a range of financial services in the UAE, Kuwait and Oman.",
    "Unicoin DCX Exchange is a well-known foreign exchange offering a range of financial services in the UAE, Kuwait and Oman."
      ];
  return (
    <div className="section7 ">
                <h1 >Featured Stories</h1>
    <Row xs={1} sm={2} md={3} lg={3}  className="g-4 d-flex justify-content-center ">
      {im7.map((im7, jms) => (
        
        <Col key={jms}>
          <Card className="border-0  card-spacing card-section7">
            <Card.Img className="   section7cardimg" variant="top" src={im7} />
            <Card.Body>
              <Card.Text style={{fontSize:"1rem" ,fontWeight:"400",color:"blue"}} className="section7title"  >{ti7[jms]}</Card.Text>
              <Card.Title className="section7text1">{te7[jms]}</Card.Title>
              <Card.Text className="section7text2">{te17[jms]}</Card.Text>
            </Card.Body>
          </Card>

        </Col>
      ))}
    </Row>
    <Row className='d-flex justify-content-center section7btnrow'>
    <button style={{ borderRadius: '0',height:"49px",width:"300px" }} className='Section7btn'> &nbsp;  &nbsp; View all works &nbsp;  →</button>

    </Row>
    </div>
  )
}

export default Section7