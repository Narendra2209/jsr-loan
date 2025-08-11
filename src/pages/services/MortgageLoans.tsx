import React from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import hero from "@/assets/mortgage-loan.jpg";

const MortgageLoans: React.FC = () => {
  return (
    <>
      <SEO
        title="Mortgage Loans in Hyderabad | Property Valuation & Coordination"
        description="Mortgage Loans in Hyderabad with proper valuation, bank coordination, and transparent processing. Apply with JSR Financial Associates."
        canonicalPath="/services/mortgage-loans"
      />
      <section className="container py-12 md:py-16">
        <h1 className="font-heading text-3xl font-bold">Mortgage Loans in Hyderabad</h1>
        <div className="mt-6 grid items-start gap-8 md:grid-cols-2">
          <img src={hero} alt="Mortgage loan and property valuation concept" className="w-full rounded-lg border" loading="lazy" />
          <div>
            <h2 className="font-heading text-2xl font-semibold">What We Offer</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              <li>Accurate property valuation guidance</li>
              <li>Multiple lender options to suit your profile</li>
              <li>End-to-end coordination with banks</li>
              <li>Transparent charges and timelines</li>
            </ul>
            <div className="mt-6">
              <Button asChild variant="brand" size="lg">
                <Link to="/contact?service=Mortgage%20Loan">Apply for Mortgage Loan</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default MortgageLoans;