import 'bootstrap-icons/font/bootstrap-icons.css';
import { Container, Row, Col, ListGroup } from 'react-bootstrap';
import '../../styles/footer.css'

function Footer() {
  return (
    <div className='footermain'>
     
     <footer>
      <Container className="pt-5 border-bottom">
        <Row>
         
           
              <Col  className="padd mb-3">
                <h5 className="mb-4 font-weight-bold  text-uppercase">Solutions</h5>
                <ListGroup>
                  <ListGroup.Item className="bg-transparent border-0  p-0 mb-2"><a href="../sales/sales-performance-market-pipeline.html">Sales</a></ListGroup.Item>
                  <ListGroup.Item className="bg-transparent border-0 p-0 mb-2"><a href="../project-management/project-management.html">Project Management</a></ListGroup.Item>
                  <ListGroup.Item className="bg-transparent border-0 p-0 mb-2"><a href="../workforce/workforce-organization-management-hr.html">Workforce</a></ListGroup.Item>
                  <ListGroup.Item className="bg-transparent border-0 p-0 mb-2"><a href="../e-commerce/e-commerce.html">E-Commerce</a></ListGroup.Item>
                  <ListGroup.Item className="bg-transparent border-0 p-0 mb-2"><a href="../finance/finance-accounting-erp.html">Finance</a></ListGroup.Item>
                  <ListGroup.Item className="bg-transparent border-0 p-0 mb-2"><a href="../business-apps/business-apps.html">Business Apps</a></ListGroup.Item>
                </ListGroup>
              </Col>
              <Col  className=" mb-3 ">
                <h5 className="mb-4 font-weight-bold text-uppercase">Developers</h5>
                <ListGroup>
                  <ListGroup.Item className="bg-transparent border-0 p-0 mb-2"><a href="https://github.com/naologic">Open Source</a></ListGroup.Item>
                  <ListGroup.Item className="bg-transparent border-0 p-0 mb-2"><a href="https://stackshare.io/naologic">Technology</a></ListGroup.Item>
                </ListGroup>
              </Col>
              </Row>
           
            <Row>
              <Container className=' footericons'>
                <div className="py-4 d-flex justify-content-center  align-items-center">
                  
                  <a className="mr-4 footertext" href="../privacy.html">Privacy & terms</a>
                  <a className='mr-4 footertext' href="../sitemap.xml">Sitemap</a>
                
                  
                  <i className="bi bi-instagram" style={{ color: '#fff', height: '25px', width: '25px', marginRight: '10px' }}></i>
      <i className="bi bi-facebook" style={{ color: '#fff', height: '25px', width: '25px', marginRight: '10px' }}></i>
      <i className="bi bi-linkedin" style={{ color: '#fff', height: '25px', width: '25px', marginRight: '10px' }}></i>
      <i className="bi bi-twitter" style={{ color: '#fff', height: '25px', width: '25px', marginRight: '10px' }}></i>

                </div>
                </Container>
            </Row>
      
      
      </Container>
    </footer>
     
    </div>
  )
}

export default Footer

