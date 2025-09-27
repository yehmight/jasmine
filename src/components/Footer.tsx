import { MapPin, Phone, Mail, Facebook, Twitter, Instagram } from "lucide-react";
import { FaAirbnb } from "react-icons/fa"; // Airbnb logo
import { Button } from "@/components/ui/button";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-400 bg-clip-text text-transparent">
              Jasmine Luxury Apartment
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium shortlet apartments with modern amenities and exceptional service. 
              Your home away from home.
            </p>
            <div className="flex space-x-3">
              
              <a 
                href="https://www.instagram.com/jasmineluxuryapartments?igsh=MWdyYzNuNzhjYjNyMQ==" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button variant="ghost" size="icon" className="hover:text-pink-500">
                  <Instagram className="h-5 w-5" />
                </Button>
              </a>
              <a 
                href="http://airbnb.com/h/jasmineluxuryapartments" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button variant="ghost" size="icon" className="hover:text-red-500">
                  <FaAirbnb className="h-5 w-5" />
                </Button>
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold">Contact</h4>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-pink-400" />
                <span>Lagos, Nigeria</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-pink-400" />
                <span>+234 803 990 6058</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-pink-400" />
                <span>Jasmineluxuryapartments@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-gray-500">
          <p className="text-sm">
            © {currentYear} Jasmine Luxury Apartment — Designed by Fixall Africa
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-pink-400 transition-colors text-sm">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-pink-400 transition-colors text-sm">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;



// import { MapPin, Phone, Mail, Facebook, Twitter, Instagram } from "lucide-react";
// import { Button } from "@/components/ui/button";

// const Footer = () => {
//   const currentYear = new Date().getFullYear();

//   return (
//     <footer className="bg-muted/30 border-t">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
//           {/* Brand */}
//           <div className="space-y-4">
//             <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
//               Jasmine Luxury Apartment
//             </h3>
//             <p className="text-muted-foreground text-sm leading-relaxed">
//               Premium shortlet apartments with modern amenities and exceptional service. 
//               Your home away from home.
//             </p>
//             <div className="flex space-x-3">
//               <Button variant="ghost" size="icon" className="hover:bg-primary/10">
//                 <Facebook className="h-4 w-4" />
//               </Button>
//               <Button variant="ghost" size="icon" className="hover:bg-primary/10">
//                 <Twitter className="h-4 w-4" />
//               </Button>
//               <Button variant="ghost" size="icon" className="hover:bg-primary/10">
//                 <Instagram className="h-4 w-4" />
//               </Button>
//             </div>
//           </div>

//           {/* Quick Links */}
//           {/* <div className="space-y-4">
//             <h4 className="font-semibold text-foreground">Quick Links</h4>
//             <div className="space-y-2">
//               {["Home", "Search", "About Us", "How it Works", "FAQs"].map((link) => (
//                 <a
//                   key={link}
//                   href="#"
//                   className="block text-muted-foreground hover:text-primary transition-colors text-sm"
//                 >
//                   {link}
//                 </a>
//               ))}
//             </div>
//           </div> */}

//           {/* Categories */}
//           {/* <div className="space-y-4">
//             <h4 className="font-semibold text-foreground">Categories</h4>
//             <div className="space-y-2">
//               {["Luxury Apartments", "Budget Options", "1 Bedroom", "2+ Bedrooms", "City Center"].map((category) => (
//                 <a
//                   key={category}
//                   href="#"
//                   className="block text-muted-foreground hover:text-primary transition-colors text-sm"
//                 >
//                   {category}
//                 </a>
//               ))}
//             </div>
//           </div> */}

//           {/* Contact Info */}
//           <div className="space-y-4">
//             <h4 className="font-semibold text-foreground">Contact</h4>
//             <div className="space-y-3">
//               <div className="flex items-center gap-3">
//                 <MapPin className="h-4 w-4 text-primary" />
//                 <span className="text-muted-foreground text-sm">Lagos, Nigeria</span>
//               </div>
//               <div className="flex items-center gap-3">
//                 <Phone className="h-4 w-4 text-primary" />
//                 <span className="text-muted-foreground text-sm"> +234 803 990 6058</span>
//               </div>
//               <div className="flex items-center gap-3">
//                 <Mail className="h-4 w-4 text-primary" />
//                 <span className="text-muted-foreground text-sm">Jasmineluxuryapartments@gmail.com</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Bottom Bar */}
//         <div className="border-t border-border mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
//           <p className="text-muted-foreground text-sm">
//             © {currentYear} Jasmine Luxury Apartment, All rights reserved, Designed by Fixall Africa
//           </p>
//           <div className="flex gap-6">
//             <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">
//               Privacy Policy
//             </a>
//             <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">
//               Terms of Service
//             </a>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;