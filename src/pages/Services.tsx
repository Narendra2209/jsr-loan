import React from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import homeImg from "@/assets/home-loan.jpg";
import mortgageImg from "@/assets/mortgage-loan.jpg";
import personalImg from "@/assets/personal-loan.jpg";

const Services: React.FC = () => {
  return (
    <>
      <SEO
        title="Loan Services in Hyderabad | Home, Mortgage, Personal"
        description="Explore JSR Financial Associates services: Home Loans, Mortgage Loans, Personal Loans in Hyderabad with quick approvals and expert support."
        canonicalPath="/services"
      />
      <section className="container py-12 md:py-16">
        <h1 className="font-heading text-3xl font-bold">Our Services</h1>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          <Link to="/services/home-loans" className="group rounded-lg border bg-card shadow-sm transition hover:shadow-elegant">
            <img src={homeImg} alt="Home Loans in Hyderabad" className="h-44 w-full rounded-t-lg object-cover" loading="lazy" />
            <div className="p-5">
              <h3 className="font-semibold group-hover:text-primary">Home Loans</h3>
              <p className="mt-2 text-sm text-muted-foreground">Buy your dream home with the right financing and guidance.</p>
            </div>
          </Link>
          <Link to="/services/mortgage-loans" className="group rounded-lg border bg-card shadow-sm transition hover:shadow-elegant">
            <img src={mortgageImg} alt="Mortgage Loans in Hyderabad" className="h-44 w-full rounded-t-lg object-cover" loading="lazy" />
            <div className="p-5">
              <h3 className="font-semibold group-hover:text-primary">Mortgage Loans</h3>
              <p className="mt-2 text-sm text-muted-foreground">Leverage property value with transparent, quick processing.</p>
            </div>
          </Link>
          <Link to="/services/personal-loans" className="group rounded-lg border bg-card shadow-sm transition hover:shadow-elegant">
            <img src={personalImg} alt="Personal Loans in Hyderabad" className="h-44 w-full rounded-t-lg object-cover" loading="lazy" />
            <div className="p-5">
              <h3 className="font-semibold group-hover:text-primary">Personal Loans</h3>
              <p className="mt-2 text-sm text-muted-foreground">Quick approvals with minimal documentation.</p>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
};

export default Services;