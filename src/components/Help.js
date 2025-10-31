import React, { useState } from "react";
import "./Help.css";

const Help = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    issueType: "system-issue",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log("Help request submitted:", formData);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        issueType: "system-issue",
      });
    }, 3000);
  };

  return (
    <div className="help-page">
      <div className="help-container">
        <h1 className="help-title">🆘 Help & Support Center</h1>
        <p className="help-intro">
          Experiencing issues with the system? We're here to help! 
          If the system isn't responding or you're facing any problems, 
          please fill out the form below and we'll get back to you as soon as possible.
        </p>

        <div className="help-sections">
          <div className="contact-info-card">
            <h3>📞 Direct Contact</h3>
            <div className="contact-details">
              <p>
                <strong>📧 Email:</strong>{" "}
                <a href="mailto:abunuwudu@gmail.com">abunuwudu@gmail.com</a>
              </p>
              <p>
                <strong>📱 Phone:</strong>{" "}
                <a href="tel:+251925179375">+251 925 179 375</a>
              </p>
              <p>
                <strong>🕒 Response Time:</strong> Usually within 24 hours
              </p>
            </div>
          </div>

          {!submitted ? (
            <form className="help-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="issueType">Issue Type *</label>
                <select
                  id="issueType"
                  name="issueType"
                  value={formData.issueType}
                  onChange={handleChange}
                  required
                  className="form-select"
                >
                  <option value="system-issue">System Not Responding</option>
                  <option value="payment-issue">Payment Problem</option>
                  <option value="order-issue">Order Related Issue</option>
                  <option value="account-issue">Account Problem</option>
                  <option value="other">Other Issue</option>
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+251 XXX XXX XXX"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Brief description of the issue"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Please describe your issue in detail. Include any error messages, what you were trying to do, and when the problem occurred..."
                  className="form-textarea"
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                Send Help Request
              </button>
            </form>
          ) : (
            <div className="success-message">
              <div className="success-icon">✅</div>
              <h3>Request Submitted Successfully!</h3>
              <p>
                Thank you for contacting us. We've received your help request 
                and will get back to you as soon as possible. You can also reach 
                us directly at <strong>abunuwudu@gmail.com</strong> or 
                <strong> +251 925 179 375</strong>.
              </p>
            </div>
          )}

          <div className="faq-section">
            <h3>💡 Common Issues & Solutions</h3>
            <div className="faq-item">
              <h4>Q: The page is not loading</h4>
              <p>
                A: Try refreshing the page (Ctrl+F5 or Cmd+Shift+R), clear your 
                browser cache, or try a different browser.
              </p>
            </div>
            <div className="faq-item">
              <h4>Q: Payment is not processing</h4>
              <p>
                A: Check your internet connection, verify your payment details, 
                and ensure you've selected a payment method. If the problem 
                persists, contact us directly.
              </p>
            </div>
            <div className="faq-item">
              <h4>Q: Cart items disappeared</h4>
              <p>
                A: Cart items are saved in your browser. Try refreshing the 
                page or check if cookies are enabled in your browser settings.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Help;
