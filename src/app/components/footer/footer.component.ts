import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-section">
          <h4>About KnowPhysics</h4>
          <p>Empowering physics education through interactive learning, comprehensive explanations, and practical experiments.</p>
        </div>
        <div class="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#formulas">Formulas</a></li>
            <li><a href="#experiments">Experiments</a></li>
            <li><a href="#glossary">Glossary</a></li>
          </ul>
        </div>
        <div class="footer-section">
          <h4>Contact</h4>
          <p>Email: <a href="mailto:info@knowphysics.com">info@knowphysics.com</a></p>
          <p>Support: <a href="mailto:support@knowphysics.com">support@knowphysics.com</a></p>
        </div>
        <div class="footer-section">
          <h4>Follow Us</h4>
          <div class="social-links">
            <a href="https://twitter.com" target="_blank" rel="noopener">Twitter</a>
            <a href="https://facebook.com" target="_blank" rel="noopener">Facebook</a>
            <a href="https://youtube.com" target="_blank" rel="noopener">YouTube</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 KnowPhysics. All rights reserved. | <a href="#">Privacy Policy</a> | <a href="#">Terms of Service</a></p>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 3rem 2rem 1rem;
      margin-top: auto;
    }

    .footer-content {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      max-width: 1200px;
      margin: 0 auto;
      margin-bottom: 2rem;
    }

    .footer-section h4 {
      font-size: 1.1rem;
      margin: 0 0 1rem 0;
      font-weight: 700;
    }

    .footer-section p {
      margin: 0.5rem 0;
      line-height: 1.6;
      font-size: 0.95rem;
      opacity: 0.9;
    }

    .footer-section ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .footer-section ul li {
      margin: 0.5rem 0;
    }

    .footer-section a {
      color: white;
      text-decoration: none;
      transition: opacity 0.3s ease;
       font-weight: 500;
    }

    .footer-section a:hover {
      opacity: 0.8;
      text-decoration: underline;
    }

    .social-links {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .social-links a {
      display: inline-block;
      padding: 0.5rem 1rem;
      background-color: rgba(255, 255, 255, 0.15);
      border-radius: 4px;
      transition: all 0.3s ease;
    }

    .social-links a:hover {
      background-color: rgba(255, 255, 255, 0.25);
      transform: translateY(-2px);
    }

    .footer-bottom {
      text-align: center;
      padding-top: 2rem;
      border-top: 1px solid rgba(255, 255, 255, 0.2);
      font-size: 0.9rem;
      opacity: 0.8;
    }

    .footer-bottom a {
      color: white;
      text-decoration: none;
    }

    .footer-bottom a:hover {
      text-decoration: underline;
    }
  `]
})
export class FooterComponent {}
