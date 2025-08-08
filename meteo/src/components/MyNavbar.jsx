import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import {useState} from 'react';
import {Form,FormControl,Button} from 'react-bootstrap';

const MyNavbar =({onSearch})=>{

  const [searchTerm,setSearchTerm]=useState('');
  const handleSubmit=(e)=>{

    e.preventDefault();
    onSearch(searchTerm)
  }
    return(
          <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#home">Meteo</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
          
          </Nav>
          <Nav>
      <Form className='d-flex' onSubmit={handleSubmit}>
        <FormControl type='search'
        placeholder='Cerca città italiana'
        className='me-2'
        value={searchTerm}
        onChange={(e)=>setSearchTerm(e.target.value)}
        aria-label='Search'/>
<Button variant='outline-primary' type='submit'>
  Cerca
</Button>
      </Form>  
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    )
}
export default MyNavbar