import React from "react";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useSearchParams } from "react-router-dom";

const Contact: React.FC = () => {
  const { toast } = useToast();
  const [params] = useSearchParams();
  const defaultService = params.get('service') ?? '';

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const data = new FormData(form);
    const name = data.get('name');
    toast({ title: 'Thanks for reaching out! 👋', description: `Dear ${name}, our team will contact you shortly.` });
    form.reset();
  }

  return (
    <>
      <SEO
        title="Contact JSR Financial Associates | Apply for a Loan"
        description="Contact JSR Financial Associates in LB Nagar, Hyderabad. Phone: 9000781967. Email: jsrhomeloans@gmail.com. Apply for Home, Mortgage, or Personal Loans."
        canonicalPath="/contact"
      />
      <section className="container py-12 md:py-16">
        <h1 className="font-heading text-3xl font-bold">Contact Us</h1>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-heading text-2xl font-semibold">Get in Touch</h2>
            <p className="mt-2 text-sm text-muted-foreground">Address: 11-14-518/1, 103 First Floor, Amrutha Pride, Siri Nagar Colony, LB Nagar, Hyderabad - 500 074</p>
            <p className="mt-2 text-sm">Phone: <a className="text-primary" href="tel:9000781967">9000781967</a></p>
            <p className="text-sm">Email: <a className="text-primary" href="mailto:jsrhomeloans@gmail.com">jsrhomeloans@gmail.com</a></p>
            <p className="mt-2 text-sm text-muted-foreground">Hours: Mon-Sat 9:30 AM - 7:00 PM</p>
          </div>
          <form onSubmit={handleSubmit} className="rounded-lg border p-6 shadow-sm">
            <div className="grid gap-4">
              <div>
                <label className="text-sm font-medium" htmlFor="name">Full Name</label>
                <input id="name" name="name" required className="mt-1 w-full rounded-md border bg-background px-3 py-2" placeholder="Your name" />
              </div>
              <div>
                <label className="text-sm font-medium" htmlFor="phone">Phone</label>
                <input id="phone" name="phone" required className="mt-1 w-full rounded-md border bg-background px-3 py-2" placeholder="Your phone number" />
              </div>
              <div>
                <label className="text-sm font-medium" htmlFor="email">Email</label>
                <input id="email" name="email" type="email" className="mt-1 w-full rounded-md border bg-background px-3 py-2" placeholder="Your email (optional)" />
              </div>
              <div>
                <label className="text-sm font-medium" htmlFor="service">Loan Type</label>
                <select id="service" name="service" defaultValue={defaultService} className="mt-1 w-full rounded-md border bg-background px-3 py-2">
                  <option value="">Select a service</option>
                  <option>Home Loan</option>
                  <option>Mortgage Loan</option>
                  <option>Personal Loan</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium" htmlFor="message">Message</label>
                <textarea id="message" name="message" className="mt-1 w-full rounded-md border bg-background px-3 py-2" rows={4} placeholder="Tell us about your requirement" />
              </div>
              <div>
                <Button type="submit" variant="brand" className="w-full">Submit</Button>
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  );
};

export default Contact;