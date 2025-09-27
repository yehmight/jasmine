import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ApartmentCard, { Apartment } from "@/components/ApartmentCard";
import SearchFilters from "@/components/SearchFilters";
import VideoCarousel from "@/components/VideoCarousel";
import { Button } from "@/components/ui/button";
import assert from "node:assert";


// Mock apartment data
const apartmentsData: Apartment[] = [
  {
    id: "1",
    name: "Luxury Party House",
    location: "Ikorodu, Lagos",
    // price: 350,
    rating: 4.9,
    image: "https://res.cloudinary.com/dq2uprz2q/image/upload/v1758921576/IMG-20250926-WA0008_jzzyib.jpg",
    description: "An exclusive party house designed for fun and relaxation, featuring a private swimming pool, fully stocked mini bar, Starlink-powered high-speed internet, tennis court, snooker table, and a modern gym. Ideal for group hangouts, celebrations, and unforgettable getaways in style.",
    bedrooms: 3,
    category: "luxury",
    amenities: ["WiFi", "Parking", "Kitchen", "Air Conditioning", "Ocean View", "24/7 Security"]
  },
  {
    id: "2", 
    name: "WURA",
    location: "Ikorodu, Lagos",
    // price: 120,
    rating: 4.6,
    image: "https://res.cloudinary.com/dq2uprz2q/image/upload/v1758922737/IMG-20250926-WA0091_bslwlp.jpg",
    description: "A stylish and fully furnished apartment in the heart of the city, perfect for business or leisure travelers seeking comfort and convenience.",
    bedrooms: 2,
    category: "budget",
    amenities: ["WiFi", "Kitchen", "Air Conditioning", "Near Metro"]
  },
  {
    id: "3",
    name: "AKINOLA", 
    location: "Ikorodu, Lagos",
    // price: 280,
    rating: 4.8,
    image: "https://res.cloudinary.com/dq2uprz2q/image/upload/v1758922971/IMG-20250926-WA0048_tdtxjm.jpg",
    description: "Spacious and well-equipped apartment designed for families, featuring multiple bedrooms, a full kitchen, and close proximity to schools, shops, and attractions.",
    bedrooms: 2,
    category: "2-bedroom",
    amenities: ["WiFi", "Parking", "Kitchen", "Air Conditioning", "Balcony", "Gym Access"]
  },
  {
    id: "4",
    name: "OLAWUNMI", 
    location: "Ikorodu, Lagos",
    // price: 450,
    rating: 5.0,
    image: "https://res.cloudinary.com/dq2uprz2q/image/upload/v1758923149/IMG-20250926-WA0088_n64tjr.jpg",
    description: "A warm and inviting space with all the essentials, ideal for solo travelers or couples looking for a quiet getaway.",
    bedrooms: 2,
    category: "luxury",
    amenities: ["WiFi", "Parking", "Kitchen", "Air Conditioning", "Private Terrace", "Concierge", "Pool Access"]
  },
  {
    id: "5",
    name: "LISABI", 
    location: "Ikorodu, Lagos",
    // price: 450,
    rating: 5.0,
    image: "https://res.cloudinary.com/dq2uprz2q/image/upload/v1758923382/IMG-20250926-WA0067_ifot0h.jpg",
    description: "Premium apartment with elegant interiors, high-end finishes, and world-class amenities, offering the ultimate shortlet experience.",
    bedrooms: 2,
    category: "luxury",
    amenities: ["WiFi", "Parking", "Kitchen", "Air Conditioning", "Private Terrace", "Concierge", "Pool Access"]
  },
  {
    id: "6",
    name: "SODEKE", 
    location: "Ikorodu, Lagos",
    // price: 450,
    rating: 5.0,
    image: "https://res.cloudinary.com/dq2uprz2q/image/upload/v1758924232/IMG-20250926-WA0090_io4oan.jpg",
    description: "Affordable yet comfortable apartment with modern facilities, providing excellent value for travelers who want quality on a budget.",
    bedrooms: 2,
    category: "luxury",
    amenities: ["WiFi", "Parking", "Kitchen", "Air Conditioning", "Private Terrace", "Concierge", "Pool Access"]
  },
  {
    id: "7",
    name: "EYO", 
    location: "Ikorodu, Lagos",
    // price: 450,
    rating: 5.0,
    image: "https://res.cloudinary.com/dq2uprz2q/image/upload/v1758924447/IMG-20250926-WA0074_hh5xc2.jpg",
    description: "A sleek and contemporary apartment tailored for business travelers, offering high-speed internet, a dedicated workspace, and easy access to major business districts.",
    bedrooms: 2,
    category: "luxury",
    amenities: ["WiFi", "Parking", "Kitchen", "Air Conditioning", "Private Terrace", "Concierge", "Pool Access"]
  }
];

const Index = () => {
  const navigate = useNavigate();
  const [apartments, setApartments] = useState(apartmentsData);
  const [filteredApartments, setFilteredApartments] = useState(apartmentsData);

  const handleSearch = (query: string) => {
    const filtered = apartments.filter(
      apt =>
        apt.name.toLowerCase().includes(query.toLowerCase()) ||
        apt.location.toLowerCase().includes(query.toLowerCase()) ||
        apt.description.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredApartments(filtered);
  };

//   const handleCategoryFilter = (category: string) => {
//     if (category === "all") {
//       setFilteredApartments(apartments);
//     } else if (category === "1-bedroom") {
//       setFilteredApartments(apartments.filter(apt => apt.bedrooms === 1));
//     } else if (category === "2-bedroom") {
//       setFilteredApartments(apartments.filter(apt => apt.bedrooms >= 2));
//     } else {
//       setFilteredApartments(apartments.filter(apt => apt.category === category));
//     }
//   };

//   const handlePriceFilter = (minPrice: number, maxPrice: number) => {
//     setFilteredApartments(apartments.filter(apt => apt.price >= minPrice && apt.price <= maxPrice));
//   };

  const handleApartmentClick = (apartment: Apartment) => {
    navigate(`/apartment/${apartment.id}`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Video Carousel */}
      <section className="relative h-screen">
        <VideoCarousel />
      </section>

             {/* Video Section */}
<section className="bg-gray-100 py-12">
  <div className="max-w-6xl mx-auto px-4">
    <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
      Explore Our Apartments
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Apartment Overview Video (landscape + description) */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col">
        <h3 className="text-lg font-semibold p-4 border-b">
          JASMINE APARTMENT OVERVIEW DISPLAY
        </h3>
        <video
          className="w-full h-64 md:h-80 object-cover"
          autoPlay
          muted
          loop
          playsInline
          controls
          poster="https://res.cloudinary.com/your-cloud/image/upload/v1234567890/apartment-thumb.jpg"
        >
          <source
            src="https://res.cloudinary.com/dq2uprz2q/video/upload/v1758926109/VID-20250926-WA0001_efmlph.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>

        {/* Richer Text description - hidden on small screens */}
        <div className="p-6 hidden md:block">
          <p className="text-gray-800 text-base leading-relaxed font-medium">
            Step into a world of comfort and sophistication. This apartment is 
            designed with open-plan living spaces, elegant furnishings, and large 
            windows that flood the rooms with natural light. Whether you are on a 
            short holiday, a weekend getaway, or a business trip, this home offers 
            the perfect blend of style and relaxation. 
          </p>
          <p className="mt-3 text-gray-800 text-base leading-relaxed font-medium">
            Enjoy a fully equipped kitchen, cozy bedrooms, fast WiFi, and 
            24/7 security that guarantees peace of mind throughout your stay. 
            A true retreat in the heart of the city  where comfort meets luxury.
          </p>
        </div>
      </div>

      {/* Party House Video (portrait, balanced) */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <h3 className="text-lg font-semibold p-4 border-b">
          PARTY HOUSE DISPLAY
        </h3>
        <div className="flex items-center justify-center bg-black p-2">
          <video
            className="max-w-full max-h-[600px] object-contain rounded-lg"
            autoPlay
            muted
            loop
            playsInline
            controls
            poster="https://res.cloudinary.com/your-cloud/image/upload/v1234567890/party-thumb.jpg"
          >
            <source
              src="https://res.cloudinary.com/dq2uprz2q/video/upload/v1758927979/Img_2664_kdkuak.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </div>
  </div>
</section>


      {/* Search and Listings */}
      <section id="search" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* <div className="mb-12">
            <SearchFilters
              onSearch={handleSearch}
              onCategoryFilter={handleCategoryFilter}
              onPriceFilter={handlePriceFilter}
            />
          </div> */}

          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">Available Apartments</h2>
            <p className="text-muted-foreground">
              {filteredApartments.length} units{filteredApartments.length !== 1 ? 's' : ''} of apartments
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredApartments.map((apartment) => (
              <ApartmentCard
                key={apartment.id}
                apartment={apartment}
                onClick={() => handleApartmentClick(apartment)}
              />
            ))}
          </div>

          {filteredApartments.length === 0 && (
            <div className="text-center py-16">
              <h3 className="text-2xl font-semibold mb-4">No apartments found</h3>
              <p className="text-muted-foreground mb-6">Try adjusting your search filters</p>
              <Button 
                variant="outline"
                onClick={() => {
                  setFilteredApartments(apartments);
                }}
              >
                Show All Apartments
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Trusted by Thousands</h2>
            <p className="text-muted-foreground text-lg">Join our community of satisfied guests</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">12</div>
              <div className="text-muted-foreground">Premium Properties</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">1K+</div>
              <div className="text-muted-foreground">Happy Guests</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-success mb-2">4.9</div>
              <div className="text-muted-foreground">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Support Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg">Book your perfect stay in just 3 simple steps</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center relative">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary-hover rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-2xl font-bold text-primary-foreground">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Browse & Select</h3>
              <p className="text-muted-foreground">Explore our curated collection of premium apartments and find your perfect match</p>
              <div className="hidden md:block absolute top-10 -right-4 w-8 h-0.5 bg-primary/30"></div>
            </div>
            <div className="text-center relative">
              <div className="w-20 h-20 bg-gradient-to-br from-accent to-accent-hover rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-2xl font-bold text-accent-foreground">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Book Instantly</h3>
              <p className="text-muted-foreground">Click 'Book Now' to connect via WhatsApp and secure your reservation immediately</p>
              <div className="hidden md:block absolute top-10 -right-4 w-8 h-0.5 bg-accent/30"></div>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-success to-success rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-2xl font-bold text-success-foreground">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Enjoy Your Stay</h3>
              <p className="text-muted-foreground">Arrive and enjoy your luxury accommodation with all amenities ready for you</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Enhanced */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Why Choose StayLux?</h2>
          <p className="text-muted-foreground text-lg mb-12">Experience the difference with our premium services</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 bg-card rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏠</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Premium Locations</h3>
              <p className="text-muted-foreground">Carefully selected apartments in Lagos' most desirable neighborhoods</p>
            </div>
            <div className="p-6 bg-card rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-br from-accent/20 to-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Modern Amenities</h3>
              <p className="text-muted-foreground">Fully equipped kitchens, high-speed WiFi, and luxury finishes</p>
            </div>
            <div className="p-6 bg-card rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-br from-success/20 to-success/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚀</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Instant Booking</h3>
              <p className="text-muted-foreground">Quick WhatsApp booking process for immediate confirmation</p>
            </div>
            <div className="p-6 bg-card rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🛡️</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
              <p className="text-muted-foreground">Round-the-clock assistance for all your accommodation needs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">What Our Guests Say</h2>
            <p className="text-muted-foreground text-lg">Real experiences from real people</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center mb-4">
                <div className="flex text-accent">
                  {"★".repeat(5)}
                </div>
              </div>
              <p className="text-muted-foreground mb-6 italic">"Absolutely stunning apartment with breathtaking pool views. The location was perfect and the booking process was seamless. Highly recommend!"</p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-hover rounded-full flex items-center justify-center text-white font-semibold">
                  A
                </div>
                <div className="ml-4">
                  <div className="font-semibold">Adaeze Okafor</div>
                  <div className="text-sm text-muted-foreground">Business Executive</div>
                </div>
              </div>
            </div>
            <div className="bg-card p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center mb-4">
                <div className="flex text-accent">
                  {"★".repeat(5)}
                </div>
              </div>
              <p className="text-muted-foreground mb-6 italic">"The party house exceeded all expectations! Modern amenities, incredible city views, and the WhatsApp booking made everything so convenient."</p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-accent to-accent-hover rounded-full flex items-center justify-center text-white font-semibold">
                  M
                </div>
                <div className="ml-4">
                  <div className="font-semibold">Dare Hansome</div>
                  <div className="text-sm text-muted-foreground">Juju Artist</div>
                </div>
              </div>
            </div>
            <div className="bg-card p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center mb-4">
                <div className="flex text-accent">
                  {"★".repeat(5)}
                </div>
              </div>
              <p className="text-muted-foreground mb-6 italic">"Perfect for our family vacation! Spacious, clean, and in a great location. The kids loved the amenities and we felt completely at home."</p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-success to-success rounded-full flex items-center justify-center text-white font-semibold">
                  S
                </div>
                <div className="ml-4">
                  <div className="font-semibold">Sarah Williams</div>
                  <div className="text-sm text-muted-foreground">Family Traveler</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*Membership *
      <section className="py-20 bg-gradient-to-r from-primary to-primary-hover">
  <div className="max-w-4xl mx-auto px-4 text-center text-primary-foreground">
    <h2 className="text-3xl font-bold mb-6">Join Our VIP Membership</h2>
    <p className="text-lg mb-10">
      Unlock exclusive deals, early access to luxury apartments, and special discounts 
      reserved only for our loyal members.
    </p>

    {/* Membership Card *
    <div className="max-w-sm mx-auto bg-white text-foreground rounded-2xl shadow-xl p-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-accent"></div>
      <h3 className="text-xl font-semibold mb-4">Jasmine Elite Membership</h3>
      <p className="text-muted-foreground mb-6">
        Get <span className="font-bold text-primary">20% off bookings</span>, priority support, 
        and access to members-only events.
      </p>
      <a
        href="#"
        className="inline-block px-6 py-3 bg-primary text-white font-medium rounded-lg shadow hover:opacity-90 transition"
      >
        Become a Member
      </a>
    </div>
  </div>
</section>


      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Book Your Perfect Stay?</h2>
          <p className="text-muted-foreground text-lg mb-8">Join thousands of satisfied guests who've made StayLux their home away from home</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button 
              size="lg" 
              className="px-8 py-4 h-auto text-lg"
              onClick={() => document.getElementById('search')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Browse Apartments
            </Button>
            {/* <Button 
              variant="outline" 
              size="lg"
              className="px-8 py-4 h-auto text-lg"
            >
              Contact Us
            </Button> */}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;