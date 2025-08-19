import React from "react";

export default function Contact() {
  return (
    <div className="container my-5">
      {/* Heading Section */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">Get in Touch</h1>
        <p className="text-muted fs-5">
          We believe that communication is the first step towards solving
          any challenge. If you want to share your experiences, ideas, or
          suggestions about children's digital well-being, we’d love to hear from you.
        </p>
      </div>

      {/* Contact Info Cards */}
      <div className="row justify-content-center">
        <div className="col-md-10">
          <div className="card shadow-lg border-0 rounded-4 p-4">
            <div className="row text-center">
              <div className="col-md-4 mb-4">
                <h5 className="fw-bold">📍 Location</h5>
                <p>Sector 21, Noida, Uttar Pradesh</p>
              </div>
              <div className="col-md-4 mb-4">
                <h5 className="fw-bold">📧 Email</h5>
                <p>info@childcare.org</p>
              </div>
              <div className="col-md-4 mb-4">
                <h5 className="fw-bold">📞 Phone</h5>
                <p>+91 98765 43210</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Extra Section */}
      <div className="row justify-content-center mt-5">
        <div className="col-md-8">
          <div className="card bg-light border-0 shadow-sm rounded-4 p-4">
            <h3 className="fw-bold text-center mb-3">Why Contact Us?</h3>
            <p className="text-muted fs-6">
              🌱 We aim to build awareness about the harmful effects of phone
              overuse in children. By staying connected with us, you’ll be
              part of a community that believes in nurturing healthier habits,
              balanced lifestyles, and positive growth for the young generation.
            </p>
            <ul className="text-muted fs-6">
              <li>✔ Share your feedback on our awareness campaigns</li>
              <li>✔ Collaborate with us for school and community programs</li>
              <li>✔ Get resources and guides for parents and teachers</li>
              <li>✔ Stay updated on our upcoming events & workshops</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Motivational Footer */}
      <div className="text-center mt-5">
        <p className="text-secondary">
          💡 Together, we can create a healthier and balanced digital lifestyle
          for children. Your suggestions and support truly matter to us!
        </p>
      </div>
    </div>
  );
}
