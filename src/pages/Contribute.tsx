import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { PlusCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contribute = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    scientificName: "",
    uses: "",
    preparation: "",
    caution: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Thank you for your contribution!",
      description: "Your plant submission will be reviewed by our team.",
    });
    setFormData({
      name: "",
      scientificName: "",
      uses: "",
      preparation: "",
      caution: "",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-primary text-primary-foreground py-12 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-3xl font-bold mb-2">Contribute</h1>
          <p className="text-primary-foreground/90">
            Share your knowledge about local herbal plants
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PlusCircle className="w-6 h-6" />
              Add a Plant
            </CardTitle>
            <CardDescription>
              Help expand our community database with your fieldwork findings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Plant Name *</Label>
                  <Input
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Ginger"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="scientificName">Scientific Name</Label>
                  <Input
                    id="scientificName"
                    value={formData.scientificName}
                    onChange={(e) => setFormData({ ...formData, scientificName: e.target.value })}
                    placeholder="e.g., Zingiber officinale"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="uses">Medicinal Uses *</Label>
                <Textarea
                  id="uses"
                  required
                  value={formData.uses}
                  onChange={(e) => setFormData({ ...formData, uses: e.target.value })}
                  placeholder="Describe what ailments this plant treats..."
                  rows={3}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="preparation">Preparation Method *</Label>
                <Textarea
                  id="preparation"
                  required
                  value={formData.preparation}
                  onChange={(e) => setFormData({ ...formData, preparation: e.target.value })}
                  placeholder="How to prepare this plant for medicinal use..."
                  rows={3}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="caution">Safety & Cautions *</Label>
                <Textarea
                  id="caution"
                  required
                  value={formData.caution}
                  onChange={(e) => setFormData({ ...formData, caution: e.target.value })}
                  placeholder="Important safety information and warnings..."
                  rows={3}
                />
              </div>
              
              <Button type="submit" className="w-full" size="lg">
                Submit Plant Information
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="mt-6 p-4 bg-muted rounded-lg">
          <p className="text-sm text-muted-foreground">
            <strong>Note:</strong> All submissions are reviewed before being added to the database. 
            Please ensure information is accurate and includes proper safety warnings.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contribute;
