import { Link } from "react-router-dom";
import { ArrowRight, Building2, FileText, Briefcase, Calculator, Shield, Award } from "lucide-react";
import serviceCompanyImg from "@/assets/images/service-company-registration.jpg";
import serviceGstImg from "@/assets/images/service-gst-registration.jpg";
import serviceTrademarkImg from "@/assets/images/service-trademark.jpg";
import serviceAccountingImg from "@/assets/images/service-accounting.jpg";
import serviceDscImg from "@/assets/images/service-dsc.jpg";
import serviceFssaiImg from "@/assets/images/service-fssai.jpg";

const featuredServices = [
  {
    title: "Company Registration",
    description: "Register your Private Limited, LLP, OPC or Partnership firm with expert guidance",
    image: serviceCompanyImg,
    icon: Building2,
    slug: "company-registration",
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "GST Registration",
    description: "Complete GST registration with documentation support and compliance setup",
    image: serviceGstImg,
    icon: FileText,
    slug: "gst-registration",
    color: "from-emerald-500 to-emerald-600",
  },
  {
    title: "Trademark Registration",
    description: "Protect your brand identity with trademark registration and search services",
    image: serviceTrademarkImg,
    icon: Shield,
    slug: "trademark",
    color: "from-purple-500 to-purple-600",
  },
  {
    title: "Accounting & Bookkeeping",
    description: "Professional accounting, reconciliation and financial reporting services",
    image: serviceAccountingImg,
    icon: Calculator,
    slug: "accounting-bookkeeping",
    color: "from-orange-500 to-orange-600",
  },
  {
    title: "Digital Signature (DSC)",
    description: "Get Class 3 DSC for MCA filings, GST returns and e-tendering",
    image: serviceDscImg,
    icon: Award,
    slug: "dsc",
    color: "from-cyan-500 to-cyan-600",
  },
  {
    title: "FSSAI Food License",
    description: "Basic, State or Central FSSAI license based on your business requirements",
    image: serviceFssaiImg,
    icon: Briefcase,
    slug: "fssai",
    color: "from-rose-500 to-rose-600",
  },
];

const FeaturedServices = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-background via-background to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
            Our Popular Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Expert assistance for all your legal, tax and compliance needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredServices.map((service, index) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="group relative bg-card rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-500 animate-fade-in hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                
                {/* Icon Badge */}
                <div className={`absolute top-4 right-4 w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-lg transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}>
                  <service.icon className="h-6 w-6 text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {service.description}
                </p>
                <div className="flex items-center gap-2 text-primary font-medium text-sm">
                  Learn More
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
                </div>
              </div>

              {/* Hover Border Effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/20 rounded-2xl transition-colors duration-300" />
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
          >
            View All Services
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedServices;
