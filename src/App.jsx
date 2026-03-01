// App.jsx
import React from "react";
import { Navbar, Container, Row, Col, Card, Form, Button } from "react-bootstrap";
// Note: Bootstrap CSS is imported in main.jsx, so we don't need to import it here

function App() {
  return (
    // Using React Fragment (<>...</>) to wrap multiple elements without adding extra nodes to the DOM
    <>
      <div className="App">
        {/* Navbar component from React-Bootstrap - creates a responsive navigation bar */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#home">React Bootstrap Checkpoint</Navbar.Brand>
          </Container>
        </Navbar>

        {/* Main container with margin-top utility class for spacing */}
        <Container className="mt-4">
          {/* Heading with centered text and bottom margin */}
          <h1 className="text-center mb-4">My First React App</h1>

          {/* Row component creates a flexbox grid container */}
          <Row>
            {/* Column that takes 4 grid spaces on medium screens (12-grid system) */}
            <Col md={4}>
              {/* Card component for content display with consistent styling */}
              <Card className="mb-3">
                <Card.Body>
                  <Card.Title>Card One</Card.Title>
                  <Card.Text>
                    First card - demonstrating React-Bootstrap card component
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="mb-3">
                <Card.Body>
                  <Card.Title>Card Two</Card.Title>
                  <Card.Text>
                    Second card - showcasing responsive grid layout
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="mb-3">
                <Card.Body>
                  <Card.Title>Card Three</Card.Title>
                  <Card.Text>
                    Third card - part of the Bootstrap grid system
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* New section: Form component added based on teacher feedback */}
          {/* This demonstrates additional React-Bootstrap components */}
          <Row className="mt-5">
            <Col md={6} className="mx-auto">
              {/* Card wrapper for the form to maintain consistent styling */}
              <Card>
                <Card.Body>
                  <Card.Title className="text-center mb-4">Contact Form</Card.Title>
                  
                  {/* React-Bootstrap Form component with built-in styling */}
                  <Form>
                    {/* Email input field group */}
                    <Form.Group className="mb-3" controlId="formBasicEmail">
                      <Form.Label>Email address</Form.Label>
                      <Form.Control 
                        type="email" 
                        placeholder="Enter email" 
                      />
                      <Form.Text className="text-muted">
                        We'll never share your email with anyone else.
                      </Form.Text>
                    </Form.Group>

                    {/* Password input field group */}
                    <Form.Group className="mb-3" controlId="formBasicPassword">
                      <Form.Label>Password</Form.Label>
                      <Form.Control 
                        type="password" 
                        placeholder="Password" 
                      />
                    </Form.Group>

                    {/* Checkbox input for newsletter subscription */}
                    <Form.Group className="mb-3" controlId="formBasicCheckbox">
                      <Form.Check 
                        type="checkbox" 
                        label="Subscribe to newsletter" 
                      />
                    </Form.Group>

                    {/* Select dropdown menu */}
                    <Form.Group className="mb-3">
                      <Form.Label>How did you hear about us?</Form.Label>
                      <Form.Select defaultValue="">
                        <option value="" disabled>Choose an option</option>
                        <option value="social">Social Media</option>
                        <option value="friend">Friend or Colleague</option>
                        <option value="search">Search Engine</option>
                        <option value="other">Other</option>
                      </Form.Select>
                    </Form.Group>

                    {/* Textarea for additional information */}
                    <Form.Group className="mb-3">
                      <Form.Label>Message (optional)</Form.Label>
                      <Form.Control 
                        as="textarea" 
                        rows={3} 
                        placeholder="Your message here..." 
                      />
                    </Form.Group>

                    {/* Submit button with primary styling */}
                    <Button variant="primary" type="submit" className="w-100">
                      Submit Form
                    </Button>
                  </Form>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Footer section to complete the layout and add polish */}
          <Row className="mt-5 mb-3">
            <Col className="text-center">
              <hr />
              <small className="text-muted">
                Created with React and React-Bootstrap | Vite Project
              </small>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

export default App;