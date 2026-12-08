import { Container, Nav, Navbar } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function VaultNav() {
    return (
        <Navbar bg="dark" data-bs-theme="dark">
            <Container>
                <Navbar.Brand as={Link} to="/">
                    GameVault 
                </Navbar.Brand>

                <Nav className="me-auto">
                    <Nav.Link as={Link} to="/">Home</Nav.Link>
                    <Nav.Link as={Link} to="/library">My Library</Nav.Link>
                    <Nav.Link as={Link} to="/add-game">Add Game</Nav.Link>
                    <Nav.Link as={Link} to="/statistics">Statistics</Nav.Link>
                </Nav>
            </Container>
        </Navbar>
    );

}