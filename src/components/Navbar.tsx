import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, Home as HomeIcon } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    // { name: "Home", href: "/", icon: HomeIcon },
    // { name: "Search", href: "#search", icon: Search }, 
    // // { name: "Contact", href: "#contact", icon: Phone },
    //  // { name: "Locations", href: "#locations", icon: MapPin },
    // you can add more links here later
  ];

  return (
    <nav className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center">
              <img
                src="https://res.cloudinary.com/dq2uprz2q/image/upload/v1758929910/cropped-JASMINE-LUXURY-APARTMENT-log-2-1536x613_tvkyxa.png"
                alt="Jasmine apartment Logo"
                className="h-20 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-200 font-medium"
                  >
                    <Icon className="h-4 w-4" />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Desktop CTA (Home button) */}
          <div className="hidden md:block">
            <Link to="/">
              <Button variant="default" className="shadow-lg">
                Home
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>

              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col gap-4 mt-8">
                  <div className="mb-4">
                    <h2 className="text-2xl font-bold">Jasmine Luxury Apartment</h2>
                  </div>

                  {navigation.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.name}
                        to={item.href}
                        onClick={() => setIsOpen(false)} // close sheet after click
                        className="flex items-center gap-3 px-3 py-2 text-lg font-medium text-muted-foreground hover:text-primary transition-colors duration-200"
                      >
                        <Icon className="h-5 w-5" />
                        {item.name}
                      </Link>
                    );
                  })}

                  <div className="mt-6">
                    <Link to="/" onClick={() => setIsOpen(false)}>
                      <Button variant="default" className="w-full shadow-lg">
                        Home
                      </Button>
                    </Link>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;




// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Menu, X, Home, Search, Phone, MapPin } from "lucide-react";
// import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   const navigation = [
//     { name: "Home", href: "/", icon: Home },
//     // { name: "Search", href: "#search", icon: Search },
//     // { name: "Contact", href: "#contact", icon: Phone },
//     // { name: "Locations", href: "#locations", icon: MapPin },
//   ];

//   return (
//     <nav className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b border-border">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo */}
// <div className="flex-shrink-0 flex items-center space-x-2">
//   <a href="/" className="flex items-center">
//     <img
//       src="https://res.cloudinary.com/dq2uprz2q/image/upload/v1758929910/cropped-JASMINE-LUXURY-APARTMENT-log-2-1536x613_tvkyxa.png"
//       alt="Jasmine apartment Logo"
//       className="h-20 w-auto"
//     />
//   </a>
// </div>


//           {/* Desktop Navigation */}
//           <div className="hidden md:block">
//             <div className="ml-10 flex items-center space-x-8">
//               {navigation.map((item) => (
//                 <a
//                   key={item.name}
//                   href={item.href}
//                   className="text-muted-foreground hover:text-primary transition-colors duration-200 font-medium"
//                 >
//                   {item.name}
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* Desktop CTA */}
//           <div className="hidden md:block">
//             <Button variant="default" className="shadow-lg">
//               Book Now
//             </Button>
//           </div>

//           {/* Mobile menu button */}
//           <div className="md:hidden">
//             <Sheet open={isOpen} onOpenChange={setIsOpen}>
//               <SheetTrigger asChild>
//                 <Button variant="ghost" size="icon">
//                   <Menu className="h-6 w-6" />
//                 </Button>
//               </SheetTrigger>
//               <SheetContent side="right" className="w-[300px] sm:w-[400px]">
//                 <nav className="flex flex-col gap-4 mt-8">
//                   <div className="mb-4">
//                     <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
//                       Jasmine Luxury Apartment
//                     </h2>
//                   </div>
//                   {navigation.map((item) => {
//                     const Icon = item.icon;
//                     return (
//                       <a
//                         key={item.name}
//                         href={item.href}
//                         className="flex items-center gap-3 px-3 py-2 text-lg font-medium text-muted-foreground hover:text-primary transition-colors duration-200"
//                         onClick={() => setIsOpen(false)}
//                       >
//                         <Icon className="h-5 w-5" />
//                         {item.name}
//                       </a>
//                     );
//                   })}
//                   <div className="mt-6">
//                     <Button variant="default" className="w-full shadow-lg">
//                       Book Now
//                     </Button>
//                   </div>
//                 </nav>
//               </SheetContent>
//             </Sheet>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;