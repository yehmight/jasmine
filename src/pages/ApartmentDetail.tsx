import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Star, MapPin, Users, Wifi, Car, Coffee, Utensils, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import type { Apartment } from "@/components/ApartmentCard";


// Mock apartment data
const apartmentsData: Apartment[] = [
  {
    id: "1",
    name: "Luxury Party House",
    location: "Ikorodu, Lagos",
    // price: 0,
    rating: 4.9,
    image: "https://res.cloudinary.com/dq2uprz2q/image/upload/v1758921576/IMG-20250926-WA0008_jzzyib.jpg",
    description: "An exclusive party house designed for fun and relaxation, featuring a private swimming pool, fully stocked mini bar, Starlink-powered high-speed internet, tennis court, snooker table, and a modern gym. Ideal for group hangouts, celebrations, and unforgettable getaways in style.",
    bedrooms: 3,
    category: "luxury",
    amenities: ["WiFi", "Parking", "Kitchen", "Air Conditioning","Gym Access", "Pool View", "24/7 Security",],
    gallery: ["https://res.cloudinary.com/dq2uprz2q/image/upload/v1758921576/IMG-20250926-WA0008_jzzyib.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758932183/IMG-20250926-WA0024_cei1dm.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758932186/IMG-20250926-WA0031_mzgbay.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758932185/IMG-20250926-WA0028_tne1pa.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758932185/IMG-20250926-WA0030_pxfpur.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758932184/IMG-20250926-WA0025_cqffyb.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758932167/IMG-20250926-WA0011_ihtc69.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758932183/IMG-20250926-WA0021_uarqcc.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758932169/IMG-20250926-WA0016_nuedoh.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758932168/IMG-20250926-WA0013_mmblvk.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758932169/IMG-20250926-WA0019_kdrnnk.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758932168/IMG-20250926-WA0015_imccyk.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758932167/IMG-20250926-WA0004_m3y9ke.jpg",]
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
    amenities: ["WiFi", "Parking", "Kitchen", "Air Conditioning","Gym Access", "Pool View", "24/7 Security",],
    gallery: ["https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933289/IMG-20250926-WA0091_hhxze0.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933291/IMG-20250926-WA0095_cozn4u.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933290/IMG-20250926-WA0093_qunrfl.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933290/IMG-20250926-WA0092_ntwgp4.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933289/IMG-20250926-WA0058_vcfe1e.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933290/IMG-20250926-WA0094_o6kpm4.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933289/IMG-20250926-WA0090_y0mqqq.jpg"]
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
    amenities: ["WiFi", "Parking", "Kitchen", "Air Conditioning","Gym Access", "Pool View", "24/7 Security"],
    gallery: ["https://res.cloudinary.com/dq2uprz2q/image/upload/v1758922971/IMG-20250926-WA0048_tdtxjm.jpg",
        "https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933714/IMG-20250926-WA0057_dgcdda.jpg",
        "https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933709/IMG-20250926-WA0055_qtbijg.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933709/IMG-20250926-WA0054_pr0ip2.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933706/IMG-20250926-WA0053_cnbpv6.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933704/IMG-20250926-WA0052_q23dsl.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933694/IMG-20250926-WA0046_glck4a.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933689/IMG-20250926-WA0045_a94hps.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933699/IMG-20250926-WA0049_o9ppvv.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933710/IMG-20250926-WA0056_v9j5uc.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933696/IMG-20250926-WA0048_ggxb7q.jpg"]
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
    amenities: ["WiFi", "Parking", "Kitchen", "Air Conditioning","Gym Access", "Pool View", "24/7 Security"],
    gallery: ["https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934352/IMG-20250926-WA0088_dwtd1b.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934349/IMG-20250926-WA0087_zvd7zd.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934346/IMG-20250926-WA0086_a0s1tv.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934346/IMG-20250926-WA0085_toblrn.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934345/IMG-20250926-WA0084_lyjtmp.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934340/IMG-20250926-WA0083_wmpjhl.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934340/IMG-20250926-WA0082_ercs3c.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934339/IMG-20250926-WA0081_i1lazf.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934325/IMG-20250926-WA0074_mmxjbs.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933714/IMG-20250926-WA0057_dgcdda.jpg"]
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
    amenities: ["WiFi", "Parking", "Kitchen", "Air Conditioning","Gym Access", "Pool View", "24/7 Security"],
    gallery: ["https://res.cloudinary.com/dq2uprz2q/image/upload/v1758923382/IMG-20250926-WA0067_ifot0h.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934757/IMG-20250926-WA0080_hcba4z.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934753/IMG-20250926-WA0077_bovxr4.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934751/IMG-20250926-WA0072_p2oa7i.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934745/IMG-20250926-WA0069_mn5db1.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934744/IMG-20250926-WA0064_lnfael.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934739/IMG-20250926-WA0061_ccbgj1.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934733/IMG-20250926-WA0059_ymvydo.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934733/IMG-20250926-WA0058_njylx5.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934349/IMG-20250926-WA0087_zvd7zd.jpg"]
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
    amenities: ["WiFi", "Parking", "Kitchen", "Air Conditioning","Gym Access", "Pool View", "24/7 Security"],
    gallery: ["https://res.cloudinary.com/dq2uprz2q/image/upload/v1758924232/IMG-20250926-WA0090_io4oan.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933289/IMG-20250926-WA0058_vcfe1e.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933289/IMG-20250926-WA0090_y0mqqq.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933289/IMG-20250926-WA0091_hhxze0.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933290/IMG-20250926-WA0092_ntwgp4.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933290/IMG-20250926-WA0093_qunrfl.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933290/IMG-20250926-WA0094_o6kpm4.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758933291/IMG-20250926-WA0095_cozn4u.jpg"]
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
    amenities: ["WiFi", "Parking", "Kitchen", "Air Conditioning","Gym Access", "Pool View", "24/7 Security"],
    gallery: ["https://res.cloudinary.com/dq2uprz2q/image/upload/v1758924447/IMG-20250926-WA0074_hh5xc2.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934336/IMG-20250926-WA0080_dvtzhs.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934346/IMG-20250926-WA0085_toblrn.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934340/IMG-20250926-WA0082_ercs3c.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934333/IMG-20250926-WA0079_rhbyst.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934326/IMG-20250926-WA0076_qwha7x.jpg","https://res.cloudinary.com/dq2uprz2q/image/upload/v1758934325/IMG-20250926-WA0074_mmxjbs.jpg"]
  }
];

const ApartmentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [apartment, setApartment] = useState<Apartment | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    const foundApartment = apartmentsData.find(apt => apt.id === id);
    setApartment(foundApartment || null);
  }, [id]);

  if (!apartment) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Apartment not found</h2>
          <Button onClick={() => navigate("/")} variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  const handleWhatsAppBooking = () => {
    const message = `Hi! I'm interested in booking the "${apartment.name}" apartment. Could you please provide more details about availability and booking process?`;
    const phoneNumber = "2348039906058"; // Replace with actual WhatsApp number
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const amenityIcons: { [key: string]: any } = {
    "WiFi": Wifi,
    "Parking": Car,
    "Kitchen": Utensils,
    "Air Conditioning": Coffee,
    "Pool View": MapPin,
    "24/7 Security": Users,
    "Near Metro": MapPin,
    "Balcony": MapPin,
    "Gym Access": Users,
    "Private Terrace": MapPin,
    "Concierge": Users,
    "Pool Access": Users
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Listings
          </Button>
          
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">{apartment.name}</h1>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{apartment.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-accent text-accent" />
                  <span>{apartment.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{apartment.bedrooms} bedroom{apartment.bedrooms > 1 ? 's' : ''}</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <Badge variant="secondary" className="mb-2">
                {apartment.category}
              </Badge>
              {/* <div className="text-3xl font-bold text-primary">
                ${apartment.price}<span className="text-lg text-muted-foreground">/night</span>
              </div> */}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="relative">
                <img
                  src={apartment.gallery?.[selectedImage] || apartment.image}
                  alt={apartment.name}
                  className="w-full h-96 object-cover rounded-lg"
                />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {apartment.gallery?.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${apartment.name} ${index + 1}`}
                    className={`w-full h-20 object-cover rounded cursor-pointer transition-all ${
                      selectedImage === index ? "ring-2 ring-primary" : "hover:opacity-80"
                    }`}
                    onClick={() => setSelectedImage(index)}
                  />
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-2xl font-bold mb-4">About this place</h2>
              <p className="text-muted-foreground leading-relaxed">
                {apartment.description}
              </p>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {apartment.amenities.map((amenity) => {
                  const IconComponent = amenityIcons[amenity] || Coffee;
                  return (
                    <div key={amenity} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                      <IconComponent className="w-5 h-5 text-primary" />
                      <span className="font-medium">{amenity}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6 space-y-6">
                <div className="text-center">
                  {/* <div className="text-3xl font-bold text-primary mb-2">
                    ${apartment.price}
                    <span className="text-lg text-muted-foreground font-normal">/night</span>
                  </div> */}
                  <div className="flex items-center justify-center gap-1">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <span className="font-semibold">{apartment.rating}</span>
                    <span className="text-muted-foreground">(127 reviews)</span>
                  </div>
                </div>

                <Button 
                  variant="whatsapp" 
                  size="lg" 
                  className="w-full"
                  onClick={handleWhatsAppBooking}
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Book Now
                </Button>

                <div className="text-center text-sm text-muted-foreground">
                  <p>ENJOY YOUR STAY</p>
                </div>

                {/* Location Map */}
                   <div>
                        <h3 className="font-semibold mb-3">Location</h3>
                        <div className="rounded-lg overflow-hidden shadow-md">
                            {/* Embed Map */}
                            <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3972.315021497364!2d3.5531742!3d6.6192297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103bef26fb6f5103%3A0x80795ea0fc1600e!2s2%20Baale%20Close%2C%20Omitoro%2C%20Ikorodu%20104101%2C%20Lagos!5e0!3m2!1sen!2sng!4v1695777000000!5m2!1sen!2sng"
                            width="100%"
                            height="250"
                            style={{ border: 0 }}
                            allowFullScreen={true}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>

                        {/* Directions Button */}
                        <a
                            href="https://www.google.com/maps/dir/?api=1&destination=2+Baale+Close,+Omitoro,+Ikorodu+104101,+Lagos"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block mt-4 bg-primary text-white px-4 py-2 rounded-lg shadow hover:bg-primary/90 transition"
                        >
                            Get Directions
                        </a>
                        </div>


              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApartmentDetail;