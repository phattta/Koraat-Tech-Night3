import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const navItems = [
    { name: "Home", href: "/home" },
    { name: "Tickets", href: "/tickets" },
    {
      name: "About",
      submenu: [
        { name: "What is WordCamp?", href: "/about/wordcamp" },
        { name: "What is Contributor Day?", href: "/about/contributor" },
        { name: "Code of Conduct", href: "/about/conduct" },
        { name: "Organizers", href: "/about/organizers" },
        { name: "Agreement among WordCamp Organizers, Speakers, Sponsors, and Volunteers", href: "/about/agreement" },
      ],
    },
    {
      name: "Access",
      submenu: [
        { name: "Location", href: "/access/venue" },
      ],
    },
    {
      name: "Sponsors",
      submenu: [
        { name: "Individual Sponsors", href: "/access/venue" },
      ],
    },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-primary/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded"></div>
            <span className="text-xl font-bold">
              <span className="text-foreground">KORAT</span>
              <span className="text-gradient-orange"> TECH</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 relative">
            {navItems.map((item, idx) =>
              item.submenu ? (
                <div key={idx} className="relative group">
                  {/* ปุ่มหลัก */}
                  <button
                    className="inline-flex items-center text-foreground transition-all pb-1 border-b-2 border-transparent hover:border-black"
                  >
                    {item.name}
                    <ChevronDown
                      className="ml-1 h-4 w-4 transform transition-transform duration-200 group-hover:rotate-180"
                    />
                  </button>

                  {/* Submenu */}
                  <div
                    className="absolute left-0 mt-2 w-56 bg-black shadow-lg rounded-md border p-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200"
                  >
                    <div className="flex flex-col space-y-2">
                      {item.submenu.map((sub, i) => (
                        <a
                          key={i}
                          href={sub.href}
                          className="inline text-sm text-white hover:underline hover:decoration-2 hover:decoration-white"
                        >
                          {sub.name}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <a
                  key={idx}
                  href={item.href}
                  className="inline-block text-foreground transition-all border-b-2 border-transparent hover:border-white leading-tight"
                >
                  {item.name}
                </a>
              )
            )}
            <Button variant="register" size="sm">
              Register
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <X className="h-6 w-6 text-foreground" />
            ) : (
              <Menu className="h-6 w-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="hidden md:flex items-center space-x-8 relative">
            {navItems.map((item, idx) =>
              item.submenu ? (
                <div key={idx} className="relative group">
                  {/* ปุ่มหลัก (มีขีดดำตอน hover) */}
                  <button
                    className="inline-flex items-center text-foreground transition-all 
                     pb-1 border-b-2 border-transparent hover:border-black"
                  >
                    {item.name}
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </button>

                  {/* Submenu - แสดงเมื่อ hover */}
                  <div
                    className="absolute left-0 mt-2 w-56 bg-white shadow-lg rounded-md border p-2 z-50 
                     opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                     transition-all duration-200"
                  >
                    {item.submenu.map((sub, i) => (
                      <a
                        key={i}
                        href={sub.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                      >
                        {sub.name}
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <a
                  key={idx}
                  href={item.href}
                  className="inline-flex items-center text-foreground transition-all 
                   pb-1 border-b-2 border-transparent hover:border-black"
                >
                  {item.name}
                </a>
              )
            )}
            <Button variant="register" size="sm">
              Register
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};
