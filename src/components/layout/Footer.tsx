import React from "react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  return (
    <footer className="mt-16 border-t bg-background">
      <div className="container grid gap-8 py-10 md:grid-cols-3">
        <div>
          <h3 className="font-heading text-lg font-semibold">JSR Financial Associates</h3>
          <p className="mt-2 text-sm text-muted-foreground">Trusted partner for Home, Mortgage, and Personal Loans in Hyderabad.</p>
          <p className="mt-4 text-sm">Phone: <a href="tel:9000781967" className="text-primary">9000781967</a></p>
          <p className="text-sm">Email: <a href="mailto:jsrhomeloans@gmail.com" className="text-primary">jsrhomeloans@gmail.com</a></p>
        </div>
        <div>
          <h4 className="font-semibold">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/" className="hover:text-primary">Home</Link></li>
            <li><Link to="/about" className="hover:text-primary">About</Link></li>
            <li><Link to="/services" className="hover:text-primary">Services</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Visit Us</h4>
          <address className="mt-3 not-italic text-sm">
            11-14-518/1, 103 First Floor, Amrutha Pride,<br />
            Siri Nagar Colony, LB Nagar,<br />
            Hyderabad - 500 074
          </address>
          <p className="mt-2 text-sm">Hours: Mon-Sat 9:30 AM - 7:00 PM</p>
        </div>
      </div>
      <div className="border-t py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} JSR Financial Associates. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;