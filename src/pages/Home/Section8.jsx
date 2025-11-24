import '../../styles/Section8.css'
import img1 from '../../assets/Section7/img1.jpg'
import img2 from '../../assets/Section7/img2.jpg'
import img3 from '../../assets/Section7/img3.jpg'
import img4 from '../../assets/Section7/img4.jpg'
import { Row } from 'react-bootstrap'
import Image from 'react-bootstrap/Image';


function Section8() {
  return (
    <div className='section8main'>
    <div className="section8 d-flex justify-content-center  ">
      
        <div className='avatars'>
        <Image className='avatar' src={img1} alt="o" />
        <Image className='avatar' src={img2} alt="o" />
        <Image className='avatar' src={img3} alt="o" />
        <Image className='avatar' src={img4} alt="o" />
        <Image className='avatar' src={img1} alt="o" />
        <Image className='avatar' src={img2} alt="o" />
        <Image className='avatar' src={img3} alt="o" />
        <Image className='avatar' src={img4} alt="o" />
        </div>
        
    </div>
    <h1 className=' d-flex justify-content-center'>You Will Like It Here!</h1>
        <p className=' d-flex justify-content-center'>At WAC, we are all about creating a habitat that lets you grow stronger <br />
          roots and larger branches. Together lets make a fruitful journey!</p>
        
    <Row className='d-flex justify-content-center section8btnrow'>
    <button style={{ borderRadius: '0',height:"49px",width:"300px" }} className='Section8btn'> &nbsp;  &nbsp; View all works &nbsp;  →</button>

    </Row>
    </div>
  )
}

export default Section8