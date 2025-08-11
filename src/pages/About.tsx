import React from "react";
import SEO from "@/components/SEO";

const About: React.FC = () => {
  return (
    <>
      <SEO
        title="About JSR Financial Associates | Hyderabad Loan Experts"
        description="Learn about JSR Financial Associates – mission, values, and how we help Hyderabad customers with fast, transparent Home, Mortgage, and Personal Loans."
        canonicalPath="/about"
      />
      <section className="container py-12 md:py-16">
        <h1 className="font-heading text-3xl font-bold">About Us</h1>
        <p className="mt-4 max-w-3xl text-muted-foreground">
          JSR Financial Associates is a trusted financial services firm based in LB Nagar, Hyderabad. We act as a dedicated agent between banks and customers, ensuring a smooth and transparent loan application process from start to finish.
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          <div className="rounded-lg border p-6">
            <h3 className="font-semibold">Mission</h3>
            <p className="mt-2 text-sm text-muted-foreground">To simplify access to finance by offering clear guidance, fair options, and quick support.</p>
          </div>
          <div className="rounded-lg border p-6">
            <h3 className="font-semibold">Vision</h3>
            <p className="mt-2 text-sm text-muted-foreground">To be Hyderabad’s most reliable partner for Home, Mortgage, and Personal Loans.</p>
          </div>
          <div className="rounded-lg border p-6">
            <h3 className="font-semibold">Values</h3>
            <p className="mt-2 text-sm text-muted-foreground">Transparency, trust, speed, and customer-first service.</p>
          </div>
        </div>
        <div className="mt-10">
          <h2 className="font-heading text-2xl font-semibold">Our Location</h2>
          <p className="mt-2 text-sm text-muted-foreground">11-14-518/1, 103 First Floor, Amrutha Pride, Siri Nagar Colony, LB Nagar, Hyderabad - 500 074</p>
        </div>
      </section>
    </>
  );
};

export default About;