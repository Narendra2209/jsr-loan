import React from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import hero from "@/assets/home-loan.jpg";

const HomeLoans: React.FC = () => {
  return (
    <>
      <SEO
        title="Home Loans in Hyderabad | Low Interest & Quick Approvals"
        description="Get Home Loans in Hyderabad with low interest, quick approvals, and complete support from JSR Financial Associates. Apply today."
        canonicalPath="/services/home-loans"
      />
      <section className="container py-12 md:py-16">
        <h1 className="font-heading text-3xl font-bold">Home Loans in Hyderabad</h1>
        <div className="mt-6 grid items-start gap-8 md:grid-cols-2">
          <img src={hero} alt="Happy couple signing home loan in Hyderabad" className="w-full rounded-lg border" loading="lazy" />
          <div>
            <h2 className="font-heading text-2xl font-semibold">Benefits</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              <li>Low interest rates with multiple bank options</li>
              <li>Quick approvals and transparent process</li>
              <li>Doorstep documentation assistance</li>
              <li>Support until disbursement and beyond</li>
            </ul>
            <h3 className="mt-6 font-heading text-xl font-semibold">Process</h3>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
              <li>Eligibility check and document review</li>
              <li>Bank application submission and follow-up</li>
              <li>Sanction, legal & technical clearance</li>
              <li>Disbursement coordination</li>
            </ol>
            <div className="mt-6">
              <Button asChild variant="brand" size="lg">
                <Link to="/contact?service=Home%20Loan">Apply for Home Loan</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomeLoans;