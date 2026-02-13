import React from 'react';
import { Container, Nav, Navbar } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const NavBar = () => {
    return (
        <Navbar expand='lg' variant='dark' bg='dark' className='shadow-sm py-3'>
            <Container>
                <Navbar.Brand as={Link} to='/' className='fw-bold text-uppercase'>
                    SWAPI
                </Navbar.Brand>
                <Navbar.Toggle aria-controls='navbar-nav' />
                <Navbar.Collapse id='navbar-nav'>
                    <Nav className='ms-auto'>
                        <Nav.Link as={Link} to='/Characters' className='mx-2'>
                            Characters
                        </Nav.Link>
                        <Nav.Link as={Link} to='/Films' className='mx-2'>
                            Films
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default NavBar;
