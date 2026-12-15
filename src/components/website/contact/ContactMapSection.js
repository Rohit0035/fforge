import React from "react";
import { Container } from "react-bootstrap";

const ContactMapSection = () => {
  return (
    <section className="bg-light pb-0 pt-0">
      <Container fluid className="p-0">
        <div style={{ width: "100%", height: "450px" }}>
          <iframe
            title="Office Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d465042.84867298295!2d78.97404011132812!3d24.410951276337038!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a7c3d5aa86e1%3A0x5b21f9acf4794109!2sIcon%20Offices%20-%20East%20Ham%20-%20London!5e0!3m2!1sen!2sin!4v1791454541332!5m2!1sen!2sin"
            loading="lazy"
            allowFullScreen
            style={{
              width: "100%",
              height: "100%",
              border: 0,
              display: "block",
            }}
          />
        </div>
      </Container>
    </section>
  );
};

export default ContactMapSection;