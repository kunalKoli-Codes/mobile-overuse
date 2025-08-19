import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="hero-section py-5 bg-primary text-white">
        <div className="container py-4">
          <div className="row align-items-center">
            <div className="col-lg-8 mx-auto text-center">
              <h1 className="display-4 fw-bold mb-3">About This Initiative</h1>
              <p className="lead mb-4">
                Understanding the challenges of smartphone overuse among children and its 
                long-term impact on health, development, and well-being.
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <span className="badge bg-light text-primary fs-6 py-2 px-3">Digital Wellness</span>
                <span className="badge bg-light text-primary fs-6 py-2 px-3">Child Development</span>
                <span className="badge bg-light text-primary fs-6 py-2 px-3">Screen Time Management</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 order-2 order-lg-1">
              <div className="pe-lg-4">
                <div className="d-flex align-items-center mb-3">
                  <div className="bg-primary bg-opacity-10 p-3 rounded-circle me-3">
                    <i className="bi bi-bullseye text-primary fs-2"></i>
                  </div>
                  <h2 className="fw-bold mb-0">Our Mission</h2>
                </div>
                <p className="fs-5 text-muted mb-4">
                  We aim to combat the growing epidemic of mobile phone overuse in children through 
                  awareness, education, and practical solutions. With smartphones becoming ubiquitous, 
                  children face unprecedented exposure to screens, leading to significant physical, 
                  mental, and social consequences.
                </p>
                <div className="d-flex flex-wrap gap-2">
                  <div className="d-flex align-items-center me-4">
                    <i className="bi bi-check-circle-fill text-success me-2"></i>
                    <span>Research-based information</span>
                  </div>
                  <div className="d-flex align-items-center me-4">
                    <i className="bi bi-check-circle-fill text-success me-2"></i>
                    <span>Practical strategies for families</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <i className="bi bi-check-circle-fill text-success me-2"></i>
                    <span>Community engagement</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 order-1 order-lg-2 mb-4 mb-lg-0">
              <div className="position-relative">
                <img
                  src="./about.avif"
                  alt="Mission"
                  className="img-fluid rounded shadow-lg"
                />
                <div className="position-absolute top-0 start-0 mt-3 ms-3">
                  <div className="bg-white rounded-circle p-2 shadow">
                    <i className="bi bi-heart-fill text-danger fs-4"></i>
                  </div>
                </div>
                <div className="position-absolute bottom-0 end-0 mb-3 me-3">
                  <div className="bg-primary text-white p-2 rounded">
                    <small>Making a difference together</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why It Matters Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold position-relative d-inline-block">
              Why This Matters
              <span className="position-absolute bottom-0 start-0 end-0 mx-auto title-underline"></span>
            </h2>
            <p className="text-muted lead">Understanding the multifaceted impact of screen overuse on children</p>
          </div>
          
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 hover-lift">
                <div className="card-body text-center p-4">
                  <div className="icon-wrapper bg-danger bg-opacity-10 text-danger rounded-circle mx-auto mb-3">
                    <i className="bi bi-heart-pulse fs-1"></i>
                  </div>
                  <h4 className="fw-bold text-danger">Health Concerns</h4>
                  <p className="text-muted">
                    Excessive screen exposure contributes to digital eye strain, sleep disruption, 
                    obesity, and posture-related issues in developing children.
                  </p>
                  <ul className="list-unstyled text-start mt-3">
                    <li className="mb-2">
                      <i className="bi bi-dot text-danger me-2"></i>
                      Increased risk of myopia
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-dot text-danger me-2"></i>
                      Sleep quality reduction
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-dot text-danger me-2"></i>
                      Sedentary lifestyle effects
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 hover-lift">
                <div className="card-body text-center p-4">
                  <div className="icon-wrapper bg-primary bg-opacity-10 text-primary rounded-circle mx-auto mb-3">
                    <i className="bi bi-brain fs-1"></i>
                  </div>
                  <h4 className="fw-bold text-primary">Cognitive Impact</h4>
                  <p className="text-muted">
                    Research consistently shows that higher screen time reduces focus, learning capacity, 
                    and may contribute to anxiety and depression.
                  </p>
                  <ul className="list-unstyled text-start mt-3">
                    <li className="mb-2">
                      <i className="bi bi-dot text-primary me-2"></i>
                      Reduced attention span
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-dot text-primary me-2"></i>
                      Impaired academic performance
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-dot text-primary me-2"></i>
                      Increased anxiety levels
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 hover-lift">
                <div className="card-body text-center p-4">
                  <div className="icon-wrapper bg-success bg-opacity-10 text-success rounded-circle mx-auto mb-3">
                    <i className="bi bi-people-fill fs-1"></i>
                  </div>
                  <h4 className="fw-bold text-success">Social Development</h4>
                  <p className="text-muted">
                    Children who rely heavily on digital devices often struggle with 
                    face-to-face communication, empathy, and building strong relationships.
                  </p>
                  <ul className="list-unstyled text-start mt-3">
                    <li className="mb-2">
                      <i className="bi bi-dot text-success me-2"></i>
                      Reduced social skills
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-dot text-success me-2"></i>
                      Difficulty with empathy
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-dot text-success me-2"></i>
                      Impaired relationship building
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Goals Section */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold position-relative d-inline-block">
              Our Strategic Goals
              <span className="position-absolute bottom-0 start-0 end-0 mx-auto title-underline"></span>
            </h2>
            <p className="text-muted lead">A multi-faceted approach to addressing digital wellness</p>
          </div>
          
          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <div className="text-center">
                <div className="number-badge bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3">
                  1
                </div>
                <h4 className="fw-bold">Awareness</h4>
                <p className="text-muted">
                  Educating parents, teachers, and students about the harmful effects of 
                  excessive phone usage and digital addiction through various channels.
                </p>
              </div>
            </div>
            
            <div className="col-md-6 col-lg-3">
              <div className="text-center">
                <div className="number-badge bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3">
                  2
                </div>
                <h4 className="fw-bold">Solutions</h4>
                <p className="text-muted">
                  Providing simple, practical, and actionable strategies for families to 
                  manage screen time and encourage healthier alternatives.
                </p>
              </div>
            </div>
            
            <div className="col-md-6 col-lg-3">
              <div className="text-center">
                <div className="number-badge bg-warning text-dark rounded-circle d-inline-flex align-items-center justify-content-center mb-3">
                  3
                </div>
                <h4 className="fw-bold">Research</h4>
                <p className="text-muted">
                  Highlighting scientific studies and expert insights from pediatricians, 
                  psychologists, and global health organizations.
                </p>
              </div>
            </div>
            
            <div className="col-md-6 col-lg-3">
              <div className="text-center">
                <div className="number-badge bg-info text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3">
                  4
                </div>
                <h4 className="fw-bold">Community</h4>
                <p className="text-muted">
                  Encouraging schools, communities, and families to take collective 
                  action in building healthier digital habits for children.
                </p>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-5">
            <div className="card bg-light border-0 p-4">
              <div className="card-body">
                <h5 className="fw-bold">Our Progress So Far</h5>
                <div className="row mt-4">
                  <div className="col-md-4">
                    <h3 className="text-primary fw-bold">5,000+</h3>
                    <p className="text-muted">Families Reached</p>
                  </div>
                  <div className="col-md-4">
                    <h3 className="text-primary fw-bold">200+</h3>
                    <p className="text-muted">Schools Participating</p>
                  </div>
                  <div className="col-md-4">
                    <h3 className="text-primary fw-bold">15+</h3>
                    <p className="text-muted">Expert Contributors</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* References Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold position-relative d-inline-block">
              Research & References
              <span className="position-absolute bottom-0 start-0 end-0 mx-auto title-underline"></span>
            </h2>
            <p className="text-muted lead">Our initiative is backed by leading organizations and research</p>
          </div>
          
          <div className="row g-4">
            <div className="col-md-6 col-lg-3 text-center">
              <div className="p-4 bg-white rounded shadow-sm h-100 d-flex flex-column justify-content-center">
                <i className="bi bi-journal-medical text-primary fs-1 mb-3"></i>
                <h5>American Academy of Pediatrics</h5>
                <p className="text-muted small">Screen Time Guidelines</p>
              </div>
            </div>
            
            <div className="col-md-6 col-lg-3 text-center">
              <div className="p-4 bg-white rounded shadow-sm h-100 d-flex flex-column justify-content-center">
                <i className="bi bi-globe text-success fs-1 mb-3"></i>
                <h5>World Health Organization</h5>
                <p className="text-muted small">Digital Health Impact on Children</p>
              </div>
            </div>
            
            <div className="col-md-6 col-lg-3 text-center">
              <div className="p-4 bg-white rounded shadow-sm h-100 d-flex flex-column justify-content-center">
                <i className="bi bi-book text-info fs-1 mb-3"></i>
                <h5>Common Sense Media</h5>
                <p className="text-muted small">Research on Kids & Technology</p>
              </div>
            </div>
            
            <div className="col-md-6 col-lg-3 text-center">
              <div className="p-4 bg-white rounded shadow-sm h-100 d-flex flex-column justify-content-center">
                <i className="bi bi-clipboard-data text-warning fs-1 mb-3"></i>
                <h5>Journal of Child Psychology</h5>
                <p className="text-muted small">Screen Addiction Studies</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-5 bg-primary text-white">
        <div className="container text-center py-4">
          <h2 className="fw-bold mb-3">Join Our Initiative Today</h2>
          <p className="lead mb-4">
            Together, we can make a difference in children's digital wellness
          </p>
          <Link to="/contact">
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            
            <button className="btn btn-outline-light btn-lg px-4">
              Contact Us
            </button>
            
          </div>
          </Link>
        </div>
      </section>

      <style jsx>{`
        .hero-section {
          background: linear-gradient(135deg, #0d6efd 0%, #0a58ca 100%);
        }
        .hover-lift {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .hover-lift:hover {
          transform: translateY(-5px);
          box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.15) !important;
        }
        .icon-wrapper {
          width: 80px;
          height: 80px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .number-badge {
          width: 50px;
          height: 50px;
          font-size: 1.5rem;
          font-weight: bold;
        }
        .title-underline {
          width: 80px;
          height: 3px;
          background: #0d6efd;
          margin-bottom: -10px;
        }
        .about-page {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
      `}</style>

      {/* Bootstrap Icons */}
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.0/font/bootstrap-icons.css" />
    </div>
  );
};

export default About;