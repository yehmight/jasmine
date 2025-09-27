import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, Users } from "lucide-react";

export interface Apartment {
  id: string;
  name: string;
  location: string;
//   price: number;
  rating: number;
  image: string;
  description: string;
  bedrooms: number;
  category: string;
  amenities: string[];
  gallery?: string[];
}

interface ApartmentCardProps {
  apartment: Apartment;
  onClick: () => void;
}

const ApartmentCard = ({ apartment, onClick }: ApartmentCardProps) => {
  return (
    <Card 
      className="group cursor-pointer overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      onClick={onClick}
    >
      <div className="relative overflow-hidden">
        <img
          src={apartment.image}
          alt={apartment.name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4">
          <Badge variant="secondary" className="bg-background/90 backdrop-blur">
            {apartment.category}
          </Badge>
        </div>
        {/* <div className="absolute top-4 right-4">
          <Badge variant="outline" className="bg-background/90 backdrop-blur text-foreground">
            ${apartment.price}/night
          </Badge>
        </div> */}
      </div>
      
      <CardContent className="p-6">
        <div className="space-y-3">
          <div className="flex items-start justify-between">
            <h3 className="font-semibold text-lg leading-tight line-clamp-1">
              {apartment.name}
            </h3>
            <div className="flex items-center gap-1 ml-2">
              <Star className="h-4 w-4 fill-accent text-accent" />
              <span className="text-sm font-medium">{apartment.rating}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">{apartment.location}</span>
          </div>
          
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="h-4 w-4" />
            <span className="text-sm">{apartment.bedrooms} bedroom{apartment.bedrooms > 1 ? 's' : ''}</span>
          </div>
          
          <p className="text-muted-foreground text-sm line-clamp-2">
            {apartment.description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default ApartmentCard;