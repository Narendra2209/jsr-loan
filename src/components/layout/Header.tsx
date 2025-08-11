import React from "react";
import { Link, NavLink } from "react-router-dom";
import { Phone, Mail, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/lovable-uploads/d2545961-e343-4de6-a88a-fa71130f7f6d.png"
              alt="JSR Financial Associates logo with sun and home icon"
              className="h-10 w-auto"
              loading="lazy"
            />
            <span className="font-heading text-lg font-semibold text-foreground">
              JSR Financial Associates
            </span>
          </Link>
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          <NavLink to="/" className={({isActive}) => `text-sm ${isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>Home</NavLink>
          <NavLink to="/about" className={({isActive}) => `text-sm ${isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>About</NavLink>
          <div className="group relative">
            <NavLink to="/services" className={({isActive}) => `text-sm inline-flex items-center gap-1 ${isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
              Services <ChevronDown className="size-4" />
            </NavLink>
            <div className="invisible absolute right-0 mt-2 w-56 rounded-md border bg-background p-2 opacity-0 shadow-md transition-all group-hover:visible group-hover:opacity-100">
              <NavLink to="/services/home-loans" className="block rounded px-3 py-2 text-sm hover:bg-accent">Home Loans</NavLink>
              <NavLink to="/services/mortgage-loans" className="block rounded px-3 py-2 text-sm hover:bg-accent">Mortgage Loans</NavLink>
              <NavLink to="/services/personal-loans" className="block rounded px-3 py-2 text-sm hover:bg-accent">Personal Loans</NavLink>
            </div>
          </div>
          <NavLink to="/contact" className={({isActive}) => `text-sm ${isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>Contact</NavLink>
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a href="tel:9000781967" className="flex items-center gap-2 text-sm text-foreground">
            <Phone className="size-4 text-primary" /> 9000781967
          </a>
          <a href="mailto:jsrhomeloans@gmail.com" className="flex items-center gap-2 text-sm text-foreground">
            <Mail className="size-4 text-primary" /> jsrhomeloans@gmail.com
          </a>
          <Button asChild variant="brand" size="lg">
            <Link to="/contact">Apply for Your Loan</Link>
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <a href="tel:9000781967" className="flex items-center gap-1 text-sm text-foreground"><Phone className="size-4 text-primary" /> Call</a>
          <Button asChild variant="brand" size="sm">
            <Link to="/contact">Apply</Link>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;