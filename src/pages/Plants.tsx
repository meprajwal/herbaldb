import { useState, useMemo } from "react";
import SearchBar from "@/components/SearchBar";
import PlantCard from "@/components/PlantCard";
import { plants } from "@/data/plants";

const Plants = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPlants = useMemo(() => {
    if (!searchTerm.trim()) return plants;
    
    const searchLower = searchTerm.toLowerCase();
    return plants.filter(plant => 
      plant.ailments.some(ailment => ailment.toLowerCase().includes(searchLower)) ||
      plant.name.toLowerCase().includes(searchLower) ||
      plant.uses.some(use => use.toLowerCase().includes(searchLower))
    );
  }, [searchTerm]);

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-primary text-primary-foreground py-12 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-3xl font-bold mb-2">Plant Database</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        
        {filteredPlants.length > 0 ? (
          <>
            <h2 className="text-xl font-semibold text-foreground mb-6">
              {searchTerm ? `${filteredPlants.length} result${filteredPlants.length !== 1 ? 's' : ''}` : 'All Plants'}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredPlants.map((plant) => (
                <PlantCard key={plant.id} plant={plant} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground mb-2">
              No plants found for "{searchTerm}"
            </p>
            <p className="text-sm text-muted-foreground">
              Try: nausea, inflammation, anxiety, cold, or digestive
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Plants;
