import styles from "./page.module.css";

export default function Contact() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Contact Us ☕</h1>
        <p>We'd love to hear from you!</p>
      </div>

      <div className={styles.contactSection}>
        <div className={styles.contactInfo}>
          <h2>Get In Touch</h2>

          <p>📍 Pune, Maharashtra, India</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ hello@brewbliss.com</p>

          <h3>Opening Hours</h3>
          <p>Monday - Friday: 8:00 AM - 10:00 PM</p>
          <p>Saturday - Sunday: 9:00 AM - 11:00 PM</p>
        </div>

        <div className={styles.contactForm}>
          <h2>Send Us a Message</h2>

          <form>
            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Your Email"
            />

            <input
              type="text"
              placeholder="Subject"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
            ></textarea>

            <button type="submit">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}