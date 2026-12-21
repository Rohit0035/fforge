
import React from "react";
import { Container } from "react-bootstrap";

const ContactMapSection = () => {
    return (
        <section className="bg-light py-0">
            <Container fluid className="p-0">
                <div
                    className="w-100"
                    style={{ height: "450px" }}
                >
                    <iframe
                        title="FFORGE360 Bengaluru Location"
                        src="https://maps.google.com/maps?q=Bengaluru%2C%20Karnataka%2C%20India&t=&z=12&ie=UTF8&iwloc=&output=embed"
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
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
