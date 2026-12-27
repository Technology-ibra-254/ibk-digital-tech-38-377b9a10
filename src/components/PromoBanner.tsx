import { Link } from "react-router-dom";

const PromoBanner = () => (
  <div className="fixed top-0 left-0 right-0 z-[400] h-9 bg-[#e8f4fd] text-[#1e1e1e]">
    <div className="container mx-auto h-full px-4 flex items-center justify-between gap-3 text-xs">
      <p className="truncate">
        <span className="font-semibold">We're hiring</span>
        <span className="hidden sm:inline">: Online Client Hunters</span> · 30% commission
        <span className="hidden md:inline">, paid immediately once the client pays their project deposit</span>
      </p>
      <Link to="/apply" className="shrink-0 font-medium underline underline-offset-4 hover:text-primary">
        Apply now
      </Link>
    </div>
  </div>
);

export default PromoBanner;
