import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import leaf from "../../Assets/Projects/leaf.png";

import editor from "../../Assets/Projects/codeEditor.png";
import chatify from "../../Assets/Projects/chatify.png";

import bitsOfCode from "../../Assets/Projects/blog.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "black" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              title="SPORTSMAN SPONSORSHIP WEB APPLICATION"
              description="Devoloped a dynamic web application that connects athletes with potential sponsors in the sports industry."
              ghLink="https://github.com/praveenapanneerselvam/LICENSE-AND-PASSPORT-APPOINTMENT-SYSTEM.git"
              
            />
          </Col>

          
        </Row>
      </Container>
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Internships </strong>
        </h1>
        <p style={{ color: "black" }}>
          Here are a few internships I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              title="Data Science using Python"
              description="in IIT Madras , Completed on November 3, 2023"
            />
          </Col>
          
          <Col md={4} className="project-card">
            <ProjectCard
              title="Embedded Systems and IOT"
              description="in Hindustan College of Engineering and Technology , Completed on March 27, 2024"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              
              title="Python and AI"
              description="in Google Developer Student Community, Completed on January 7, 2024"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
             
              title="Web Development"
              description="in Codebind Technologies , Completed on February 5, 2025"
            />
          </Col>
          
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
