import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle } from "lucide-react";
import { Plant } from "@/data/plants";

interface PlantCardProps {
  plant: Plant;
}

const PlantCard = ({ plant }: PlantCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <div className="aspect-video bg-muted">
        <img 
          src={plant.image} 
          alt={plant.name}
          className="w-full h-full object-cover"
        />
      </div>
      
      <CardHeader className="pb-3">
        <CardTitle className="text-xl">{plant.name}</CardTitle>
        <CardDescription className="text-sm italic">
          {plant.scientificName}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div>
          <h4 className="font-semibold text-sm mb-1">Uses</h4>
          <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
            {plant.uses.map((use, index) => (
              <li key={index}>{use}</li>
            ))}
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold text-sm mb-1">Preparation</h4>
          <p className="text-sm text-muted-foreground">{plant.preparation}</p>
        </div>
        
        <div className="bg-destructive/10 rounded-lg p-2">
          <h4 className="font-semibold text-destructive text-sm mb-1 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            Caution
          </h4>
          <p className="text-xs text-destructive/90">{plant.caution}</p>
        </div>
        
        <div className="flex flex-wrap gap-1 pt-1">
          {plant.ailments.slice(0, 4).map((ailment) => (
            <Badge key={ailment} variant="secondary" className="text-xs">
              {ailment}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default PlantCard;
