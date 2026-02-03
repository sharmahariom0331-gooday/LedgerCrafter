import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import "./Header.css";

// All services for mega dropdown (only services, not pages)
const allServices = [
  { name: "Accounting & Book-keeping", slug: "accounting-bookkeeping" },
  { name: "Accounting Packages", slug: "accounting-packages" },
  { name: "Accounts Reconciliation", slug: "accounts-reconciliation" },
  { name: "Company Name Search", slug: "company-name-search" },
  { name: "Corporate Tax", slug: "corporate-tax" },
  { name: "Digital Signature Certificate", slug: "dsc" },
  { name: "FSSAI Food License", slug: "fssai" },
  { name: "Gift Deed", slug: "gift-deed" },
  { name: "GST Calculator", slug: "gst-calculator", isCalculator: true },
  { name: "GST Cancellation & Revocation", slug: "gst-cancellation-revocation" },
  { name: "GST Filing", slug: "gst-filing" },
  { name: "GST Notice Handling", slug: "gst-notice-handling" },
  { name: "GST Reconciliation", slug: "gst-reconciliation" },
  { name: "GST Registration", slug: "gst-registration" },
  { name: "HSN Code Finder", slug: "hsn-code-finder" },
  { name: "Income Tax Assessment", slug: "income-tax-assessment" },
  { name: "Income Tax Calculator", slug: "income-tax-calculator" },
  { name: "Income Tax Notice", slug: "income-tax-notice" },
  { name: "Income Tax Return", slug: "income-tax-return" },
  { name: "Individual Income Tax Filing", slug: "individual-income-tax-filing" },
  { name: "ITR for LLP", slug: "itr-llp" },
  { name: "LEI Registration", slug: "lei-registration" },
  { name: "Limited Liability Partnership", slug: "llp-registration" },
  { name: "MSME Registration", slug: "msme-registration" },
  { name: "One Person Company", slug: "one-person-company" },
  { name: "Partnership Firm", slug: "partnership-firm" },
  { name: "Private Limited Company", slug: "private-limited-company" },
  { name: "Proprietorship Tax Filing", slug: "proprietorship-tax-filing" },
  { name: "Rental Agreement", slug: "rental-agreement" },
  { name: "Sale Deed", slug: "sale-deed" },
  { name: "SIP Calculator", slug: "sip-calculator" },
  { name: "Sole Proprietorship", slug: "sole-proprietorship" },
  { name: "TDS Calculator", slug: "tds-calculator" },
  { name: "TDS Compliance", slug: "tds-compliance" },
  { name: "TDS Return Filing", slug: "tds-return-filing" },
  { name: "Trademark", slug: "trademark" },
  { name: "Udyam Registration", slug: "udyam-registration" },
  { name: "Virtual CFO", slug: "virtual-cfo" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="container mx-auto">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[hsl(43,90%,50%)] to-[hsl(38,85%,40%)] shadow-md group-hover:shadow-lg transition-shadow">
              <span className="text-xl font-bold text-white">L</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-[hsl(43,90%,50%)] to-[hsl(38,85%,40%)] bg-clip-text text-transparent">
              LedgerCrafter
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link
              to="/"
              className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group ${
                isActive("/") 
                  ? "text-primary bg-primary/5" 
                  : "text-foreground hover:text-primary"
              }`}
            >
              Home
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary rounded-full group-hover:w-1/2 transition-all duration-300" />
            </Link>

            {/* Services Mega Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button 
                className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group ${
                  servicesOpen ? "text-primary" : "text-foreground hover:text-primary"
                }`}
              >
                Services 
                <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Mega Dropdown Menu */}
              <div 
                className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[700px] bg-card border border-border rounded-xl shadow-xl overflow-hidden transition-all duration-300 origin-top ${
                  servicesOpen 
                    ? "opacity-100 scale-100 visible" 
                    : "opacity-0 scale-95 invisible"
                }`}
              >
                <div className="p-6">
                  <div className="grid grid-cols-3 gap-2">
                    {allServices.map((service, index) => (
                      <Link
                        key={service.slug}
                        to={service.isCalculator ? `/${service.slug}` : `/services/${service.slug}`}
                        className="px-3 py-2 text-sm text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-200 hover:translate-x-1"
                        style={{ animationDelay: `${index * 20}ms` }}
                        onClick={() => setServicesOpen(false)}
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-border">
                    <Link 
                      to="/services" 
                      className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:underline"
                      onClick={() => setServicesOpen(false)}
                    >
                      View All Services →
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <Link
              to="/blog"
              className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group ${
                isActive("/blog") 
                  ? "text-primary bg-primary/5" 
                  : "text-foreground hover:text-primary"
              }`}
            >
              Blog
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary rounded-full group-hover:w-1/2 transition-all duration-300" />
            </Link>

            <Link
              to="/about"
              className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group ${
                isActive("/about") 
                  ? "text-primary bg-primary/5" 
                  : "text-foreground hover:text-primary"
              }`}
            >
              About
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary rounded-full group-hover:w-1/2 transition-all duration-300" />
            </Link>

            <Link
              to="/faqs"
              className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group ${
                isActive("/faqs") 
                  ? "text-primary bg-primary/5" 
                  : "text-foreground hover:text-primary"
              }`}
            >
              FAQs
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary rounded-full group-hover:w-1/2 transition-all duration-300" />
            </Link>

            <Link
              to="/contact"
              className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group ${
                isActive("/contact") 
                  ? "text-primary bg-primary/5" 
                  : "text-foreground hover:text-primary"
              }`}
            >
              Contact
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary rounded-full group-hover:w-1/2 transition-all duration-300" />
            </Link>
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden lg:flex items-center">
            <Button variant="hero" size="default" asChild className="shadow-lg hover:shadow-xl transition-shadow">
              <Link to="/contact">
                <Phone className="h-4 w-4" />
                Talk to an Expert
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="lg:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-1">
              <Link
                to="/"
                className="px-4 py-3 rounded-lg text-sm font-medium hover:bg-muted transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/services"
                className="px-4 py-3 rounded-lg text-sm font-medium hover:bg-muted transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Services
              </Link>
              <Link
                to="/blog"
                className="px-4 py-3 rounded-lg text-sm font-medium hover:bg-muted transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Blog
              </Link>
              <Link
                to="/about"
                className="px-4 py-3 rounded-lg text-sm font-medium hover:bg-muted transition-colors"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
              <Link
                to="/faqs"
                className="px-4 py-3 rounded-lg text-sm font-medium hover:bg-muted transition-colors"
                onClick={() => setIsOpen(false)}
              >
                FAQs
              </Link>
              <Link
                to="/contact"
                className="px-4 py-3 rounded-lg text-sm font-medium hover:bg-muted transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
              <div className="pt-3 px-4">
                <Button variant="hero" className="w-full" asChild>
                  <Link to="/contact" onClick={() => setIsOpen(false)}>
                    <Phone className="h-4 w-4" />
                    Talk to an Expert
                  </Link>
                </Button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
