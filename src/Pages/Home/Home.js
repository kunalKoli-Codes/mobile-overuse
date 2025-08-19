import React, { useState } from "react";

const Home = () => {
  const [activeTab, setActiveTab] = useState("effects");

  return (
    <div className="overflow-hidden">
      {/* ✅ Hero Section */}
      <section className="container py-5 mt-4">
        <div className="row align-items-center">
          {/* Left Content */}
          <div className="col-lg-6 text-center text-lg-start">
            <h1 className="display-4 fw-bold text-primary mb-3">
              Mobile Overuse in Children 📱
            </h1>
            <p className="lead mt-3 text-muted">
              Excessive phone usage is silently affecting children's{" "}
              <span className="highlight-text">health</span>,{" "}
              <span className="highlight-text">learning</span>, and{" "}
              <span className="highlight-text">relationships</span>.  
              Let's raise awareness and promote a balanced digital lifestyle.
            </p>
          </div>

          {/* Right Image */}
          <div className="col-lg-6 text-center mt-5 mt-lg-0">
            <div className="position-relative">
              <img
                src="/mobile.jpg"
                alt="Children with mobile"
                className="img-fluid rounded shadow-lg main-image"
              />
              <div className="stats-box stats-box-1 shadow">
                <h4 className="mb-0 text-danger">7+ Hours</h4>
                <small>Daily screen time</small>
              </div>
              <div className="stats-box stats-box-2 shadow">
                <h4 className="mb-0 text-warning">42%</h4>
                <small>Experience sleep problems</small>
              </div>
              <div className="stats-box stats-box-3 shadow">
                <h4 className="mb-0 text-info">2x Risk</h4>
                <small>Of anxiety & depression</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ About Section */}
      <section className="py-5 bg-light-alt">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10 text-center">
              <h2 className="fw-bold mb-4">Why This Matters?</h2>
              <p className="text-muted fs-5">
                Children today are growing up in a digital world, but excessive
                mobile use is leading to serious challenges in{" "}
                <strong>physical health</strong>, <strong>social development</strong>,{" "}
                and <strong>academic performance</strong>.  
                We must act before it's too late.
              </p>
              <div className="row mt-5 g-4">
                <div className="col-md-4">
                  <div className="px-3">
                    <div className="icon-wrapper mb-3">
                      <i className="bi bi-heart-pulse text-danger fs-1"></i>
                    </div>
                    <h5>Physical Health</h5>
                    <p className="text-muted small">
                      Sedentary lifestyle, obesity, vision problems, and sleep disorders
                    </p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="px-3">
                    <div className="icon-wrapper mb-3">
                      <i className="bi bi-people text-primary fs-1"></i>
                    </div>
                    <h5>Social Development</h5>
                    <p className="text-muted small">
                      Reduced face-to-face interaction and empathy skills
                    </p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="px-3">
                    <div className="icon-wrapper mb-3">
                      <i className="bi bi-book text-success fs-1"></i>
                    </div>
                    <h5>Academic Performance</h5>
                    <p className="text-muted small">
                      Shorter attention spans and decreased learning capabilities
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ Stats & Effects Section */}
      <section className="py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-5">The Impact of Screen Addiction</h2>
          
          <div className="row mb-5">
            <div className="col-md-8 mx-auto">
              <div className="card border-0 shadow-lg">
                <div className="card-body p-4">
                  <div className="row text-center">
                    <div className="col-md-4 border-end">
                      <h2 className="text-danger display-4 fw-bold">7+</h2>
                      <p className="text-muted">Hours daily screen time</p>
                    </div>
                    <div className="col-md-4 border-end">
                      <h2 className="text-warning display-4 fw-bold">42%</h2>
                      <p className="text-muted">Experience sleep problems</p>
                    </div>
                    <div className="col-md-4">
                      <h2 className="text-info display-4 fw-bold">2x</h2>
                      <p className="text-muted">Increased risk of anxiety</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mb-4">
            <div className="btn-group" role="group">
              <button 
                className={`btn ${activeTab === "effects" ? "btn-primary" : "btn-outline-primary"}`}
                onClick={() => setActiveTab("effects")}
              >
                Negative Effects
              </button>
              <button 
                className={`btn ${activeTab === "signs" ? "btn-primary" : "btn-outline-primary"}`}
                onClick={() => setActiveTab("signs")}
              >
                Warning Signs
              </button>
              <button 
                className={`btn ${activeTab === "solutions" ? "btn-primary" : "btn-outline-primary"}`}
                onClick={() => setActiveTab("solutions")}
              >
                Solutions
              </button>
            </div>
          </div>

          <div className="tab-content mt-4">
            {activeTab === "effects" && (
              <div className="row g-4">
                <div className="col-md-4">
                  <div className="card h-100 shadow border-0 hover-lift">
                    <div className="card-body text-center p-4">
                      <div className="icon-circle bg-danger bg-opacity-10 text-danger mb-3">
                        <i className="bi bi-eye fs-2"></i>
                      </div>
                      <h3 className="text-danger h4">👁️ Eye Strain & Vision Issues</h3>
                      <p className="text-muted">
                        Long screen hours cause digital eye strain, headaches, blurred vision, 
                        and can contribute to early myopia in children.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="card h-100 shadow border-0 hover-lift">
                    <div className="card-body text-center p-4">
                      <div className="icon-circle bg-success bg-opacity-10 text-success mb-3">
                        <i className="bi bi-brain fs-2"></i>
                      </div>
                      <h3 className="text-success h4">🧠 Mental Health Challenges</h3>
                      <p className="text-muted">
                        Overuse leads to anxiety, depression, poor concentration, 
                        and emotional regulation difficulties.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="card h-100 shadow border-0 hover-lift">
                    <div className="card-body text-center p-4">
                      <div className="icon-circle bg-primary bg-opacity-10 text-primary mb-3">
                        <i className="bi bi-book fs-2"></i>
                      </div>
                      <h3 className="text-primary h4">📚 Academic Performance Decline</h3>
                      <p className="text-muted">
                        Kids spend less time studying, have shorter attention spans, 
                        and lose interest in real-life learning activities.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "signs" && (
              <div className="card border-0 shadow-lg">
                <div className="card-body p-5">
                  <div className="row">
                    <div className="col-md-6">
                      <ul className="list-unstyled">
                        <li className="mb-3 d-flex">
                          <span className="text-danger me-2"><i className="bi bi-exclamation-circle-fill"></i></span>
                          <span>Withdrawal from family activities</span>
                        </li>
                        <li className="mb-3 d-flex">
                          <span className="text-danger me-2"><i className="bi bi-exclamation-circle-fill"></i></span>
                          <span>Loss of interest in other activities</span>
                        </li>
                        <li className="mb-3 d-flex">
                          <span className="text-danger me-2"><i className="bi bi-exclamation-circle-fill"></i></span>
                          <span>Irritability when asked to stop using phone</span>
                        </li>
                      </ul>
                    </div>
                    <div className="col-md-6">
                      <ul className="list-unstyled">
                        <li className="mb-3 d-flex">
                          <span className="text-danger me-2"><i className="bi bi-exclamation-circle-fill"></i></span>
                          <span>Difficulty focusing on non-screen tasks</span>
                        </li>
                        <li className="mb-3 d-flex">
                          <span className="text-danger me-2"><i className="bi bi-exclamation-circle-fill"></i></span>
                          <span>Preoccupation with digital devices</span>
                        </li>
                        <li className="mb-3 d-flex">
                          <span className="text-danger me-2"><i className="bi bi-exclamation-circle-fill"></i></span>
                          <span>Using devices to escape negative feelings</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "solutions" && (
              <div className="row g-4">
                <div className="col-md-6">
                  <div className="p-4 bg-white shadow rounded h-100 hover-lift">
                    <div className="d-flex align-items-center mb-3">
                      <div className="bg-primary bg-opacity-10 p-2 rounded me-3">
                        <i className="bi bi-clock text-primary fs-4"></i>
                      </div>
                      <h4 className="mb-0">⏳ Set Screen Time Limits</h4>
                    </div>
                    <p className="text-muted">
                      Establish daily screen time rules and stick to them. The American Academy of Pediatrics recommends:
                      <ul className="mt-2">
                        <li>No screen time for children under 18 months</li>
                        <li>1 hour per day for children 2-5 years</li>
                        <li>Consistent limits for children 6+ years</li>
                      </ul>
                    </p>
                  </div>
                </div>
                
                <div className="col-md-6">
                  <div className="p-4 bg-white shadow rounded h-100 hover-lift">
                    <div className="d-flex align-items-center mb-3">
                      <div className="bg-success bg-opacity-10 p-2 rounded me-3">
                        <i className="bi bi-slash-circle text-success fs-4"></i>
                      </div>
                      <h4 className="mb-0">🚫 Create Tech-Free Zones</h4>
                    </div>
                    <p className="text-muted">
                      Designate areas where devices are not allowed:
                      <ul className="mt-2">
                        <li>During meals and family time</li>
                        <li>In bedrooms (especially at bedtime)</li>
                        <li>During homework and study time</li>
                      </ul>
                    </p>
                  </div>
                </div>
                
                <div className="col-md-6">
                  <div className="p-4 bg-white shadow rounded h-100 hover-lift">
                    <div className="d-flex align-items-center mb-3">
                      <div className="bg-info bg-opacity-10 p-2 rounded me-3">
                        <i className="bi bi-tree text-info fs-4"></i>
                      </div>
                      <h4 className="mb-0">🌳 Encourage Alternative Activities</h4>
                    </div>
                    <p className="text-muted">
                      Promote non-screen activities that support development:
                      <ul className="mt-2">
                        <li>Sports and outdoor play</li>
                        <li>Reading physical books</li>
                        <li>Arts, crafts, and creative projects</li>
                        <li>Family board games and puzzles</li>
                      </ul>
                    </p>
                  </div>
                </div>
                
                <div className="col-md-6">
                  <div className="p-4 bg-white shadow rounded h-100 hover-lift">
                    <div className="d-flex align-items-center mb-3">
                      <div className="bg-warning bg-opacity-10 p-2 rounded me-3">
                        <i className="bi bi-people-fill text-warning fs-4"></i>
                      </div>
                      <h4 className="mb-0">👨‍👩‍👧 Model Healthy Behavior</h4>
                    </div>
                    <p className="text-muted">
                      Children learn from adult behavior:
                      <ul className="mt-2">
                        <li>Practice what you preach with your own device use</li>
                        <li>Be present during family interactions</li>
                        <li>Establish device-free family time</li>
                        <li>Communicate the reasons behind limits</li>
                      </ul>
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ✅ Call To Action */}
      <section className="py-5 text-white bg-primary-gradient">
        <div className="container text-center">
          <h2 className="fw-bold mb-3">Take Action Today!</h2>
          <p className="mb-4 fs-5">
            Small changes can make a big difference in your child's health and development
          </p>
          <div className="row justify-content-center">
            <div className="col-md-8">
              <div className="card shadow-lg border-0">
                <div className="card-body p-4">
                  <h4 className="text-primary mb-3">Screen Time Guide</h4>
<p className="text-muted">
  Get practical tips, printable charts, and age-appropriate recommendations to 
  help manage children’s screen habits effectively.
</p>
<ul className="list-unstyled text-muted">
  <li>✅ Daily screen time limits by age group</li>
  <li>✅ Healthy alternatives to mobile usage</li>
  <li>✅ Printable family agreements & charts</li>
  <li>✅ Tips to balance study, play, and digital time</li>
  <li>✅ Expert advice for digital detox routines</li>
</ul>
<p className="text-muted">
  Following these guidelines will ensure a healthier balance between 
  learning, fun, and technology use.
</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ Resources Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Trusted Resources</h2>
            <p className="text-muted">Based on recommendations from leading organizations</p>
          </div>
          <div className="row align-items-center">
            <div className="col-md-3 col-6 text-center mb-4">
              <div className="bg-white p-3 rounded shadow-sm">
                <h6 className="mb-0">American Academy of Pediatrics</h6>
              </div>
            </div>
            <div className="col-md-3 col-6 text-center mb-4">
              <div className="bg-white p-3 rounded shadow-sm">
                <h6 className="mb-0">World Health Organization</h6>
              </div>
            </div>
            <div className="col-md-3 col-6 text-center mb-4">
              <div className="bg-white p-3 rounded shadow-sm">
                <h6 className="mb-0">Common Sense Media</h6>
              </div>
            </div>
            <div className="col-md-3 col-6 text-center mb-4">
              <div className="bg-white p-3 rounded shadow-sm">
                <h6 className="mb-0">Digital Wellness Initiative</h6>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .bg-light-alt {
          background-color: #f8f9fa;
        }
        .bg-primary-gradient {
          background: linear-gradient(135deg, #0d6efd 0%, #0a58ca 100%);
        }
        .hover-lift {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .hover-lift:hover {
          transform: translateY(-5px);
          box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.15) !important;
        }
        .icon-circle {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .stats-box {
          position: absolute;
          background: white;
          padding: 10px 15px;
          border-radius: 10px;
          text-align: center;
        }
        .stats-box-1 {
          top: -15px;
          right: -10px;
        }
        .stats-box-2 {
          bottom: 30px;
          left: -20px;
        }
        .stats-box-3 {
          bottom: -15px;
          right: 30px;
        }
        .highlight-text {
          background: linear-gradient(120deg, #a8e6cf 0%, #dcedc1 100%);
          padding: 0 5px;
          border-radius: 4px;
        }
        @media (max-width: 768px) {
          .stats-box {
            position: relative;
            margin: 10px auto;
            max-width: 200px;
          }
        }
      `}</style>

      {/* Bootstrap Icons */}
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.0/font/bootstrap-icons.css" />
    </div>
  );
};

export default Home;