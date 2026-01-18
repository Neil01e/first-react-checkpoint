import React from "react";
import { Navbar, Container, Row, Col, Card } from "react-bootstrap";

function App() {
  return (
    <div className="App">
      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand>React Bootstrap Checkpoint</Navbar.Brand>
        </Container>
      </Navbar>

      <Container className="mt-4">
        <h1 className="text-center mb-4">My First React App</h1>

        <Row>
          <Col md={4}>
            <Card>
              <Card.Body>
                <Card.Title>Card One</Card.Title>
                <Card.Text>First card</Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card>
              <Card.Body>
                <Card.Title>Card Two</Card.Title>
                <Card.Text>Second card</Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card>
              <Card.Body>
                <Card.Title>Card Three</Card.Title>
                <Card.Text>Third card</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;
