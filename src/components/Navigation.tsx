import { NavLink } from "@/components/NavLink";
import { Leaf } from "lucide-react";

const Navigation = () => {
  return (
    <header className="bg-primary text-primary-foreground shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <NavLink to="/" className="flex items-center gap-2 font-bold text-lg">
            <Leaf className="w-6 h-6" />
            Herbal DB
          </NavLink>
          
          <nav className="flex gap-6">
            <NavLink 
              to="/" 
              end
              className="hover:text-primary-foreground/80 transition-colors"
              activeClassName="border-b-2 border-primary-foreground"
            >
              Home
            </NavLink>
            <NavLink 
              to="/plants"
              className="hover:text-primary-foreground/80 transition-colors"
              activeClassName="border-b-2 border-primary-foreground"
            >
              Plants
            </NavLink>
            <NavLink 
              to="/contribute"
              className="hover:text-primary-foreground/80 transition-colors"
              activeClassName="border-b-2 border-primary-foreground"
            >
              Contribute
            </NavLink>
            <NavLink 
              to="/resources"
              className="hover:text-primary-foreground/80 transition-colors"
              activeClassName="border-b-2 border-primary-foreground"
            >
              Resources
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
