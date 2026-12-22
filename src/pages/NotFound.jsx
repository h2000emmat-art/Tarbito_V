import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Button from "../components/ui/Button.jsx";

export default function NotFound() {
  return (
    <section className="bg-white pb-24 pt-36 md:pt-44">
      <div className="shell max-w-xl">
        <p className="label">404</p>
        <h1 className="display-2 mt-3 text-navy">This page is off the market</h1>
        <p className="lede mt-4">
          The address you were looking for doesn't exist — but the collection is right
          here.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/properties" variant="navy">
            Browse properties
          </Button>
          <Button to="/" variant="outlineNavy">
            <ArrowLeft size={15} strokeWidth={1.7} aria-hidden="true" />
            Back home
          </Button>
        </div>
        <Link to="/contact" className="mt-10 inline-block text-sm text-muted underline hover:text-navy">
          Or speak with an advisor
        </Link>
      </div>
    </section>
  );
}
