// Navbar.jsx
import { useState } from "react";
import { Button } from "../ui/button";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import { Menu } from "lucide-react";
import Logo from "../logo/Logo";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white text-gray-800 shadow-md p-4">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo or Brand Name */}
        <NavLink to="/">
          <Logo blacK />
        </NavLink>
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-4">
          <a href="#" className="hover:text-blue-900 font-medium">
            About
          </a>
          <a href="#" className="hover:text-blue-900 font-medium">
            Services
          </a>
          <a href="#" className="hover:text-blue-900 font-medium">
            Contact
          </a>
          <NavLink to="/signup">
            <Button
              variant={"outline"}
              className="text-blue-900 border-blue-900"
            >
              Signup Now
            </Button>
          </NavLink>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="focus:outline-none"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col space-y-4 pt-8">
                <a
                  href="#"
                  className="block p-2 hover:bg-gray-100"
                  onClick={() => setIsOpen(false)}
                >
                  Home
                </a>
                <a
                  href="#"
                  className="block p-2 hover:bg-gray-100"
                  onClick={() => setIsOpen(false)}
                >
                  About
                </a>
                <a
                  href="#"
                  className="block p-2 hover:bg-gray-100"
                  onClick={() => setIsOpen(false)}
                >
                  Services
                </a>
                <a
                  href="#"
                  className="block p-2 hover:bg-gray-100"
                  onClick={() => setIsOpen(false)}
                >
                  Contact
                </a>
                <NavLink to="/signup" className="p-2">
                  <Button
                    variant={"outline"}
                    className="text-blue-900 border-blue-900"
                  >
                    Signup Now
                  </Button>
                </NavLink>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
