import { Card, Col, Row } from "react-bootstrap";
import one1 from '../../assets/Section6/none.png';
import one2 from '../../assets/Section6/5.png';
import one3 from '../../assets/Section6/7.png';
import one4 from '../../assets/Section6/3.png'
import one5 from '../../assets/Section6/none.png'
import one6 from '../../assets/Section6/none.png'
import one7 from '../../assets/Section6/4.png'
import one8 from '../../assets/Section6/1.png'
import one9 from '../../assets/Section6/6.png'
import one10 from '../../assets/Section6/none.png'
import one11 from '../../assets/Section6/none.png'
import one12 from '../../assets/Section6/7.png'
import one13 from '../../assets/Section6/3.png'
import one14 from '../../assets/Section6/2.png'
import one15 from '../../assets/Section6/none.png'
import '../../styles/Section6.css'


function Section6() {
    const img6 = [one1,one2,one3,one4,one5,one6,one7,one8,one9,one10,one11,one12,one13,one14,one15];
   
  return (
    <div className="section6">
         <h1 >Clients</h1>
         <p>Our clints are everything to us ; so are we to them.</p>
    <Row xs={5} sm={5} md={5} lg={5} xl={5}  className="g-4">
    {img6.map((img6, abs) => (
        
        <Col key={abs}>
          <Card className="border-0       card-section6">
            <Card.Img className="section6cardimg " variant="top" src={img6} />
          </Card>

        </Col>
      ))}
    </Row>
    <Row className='d-flex justify-content-center section6btnrow'>
    <button style={{ borderRadius: '0',height:"49px",width:"300px" }} className='Section6btn'> &nbsp;  &nbsp; View all works &nbsp;  →</button>

    </Row>
    </div>
  )
}

export default Section6