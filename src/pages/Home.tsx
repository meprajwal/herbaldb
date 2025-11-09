import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, Search, PlusCircle, BookOpen } from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-primary text-primary-foreground py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <Leaf className="w-16 h-16 mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Local Herbal Plants Database
          </h1>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Community Service Program (CSP) Fieldwork Documentation
          </p>
          <Link to="/plants">
            <Button size="lg" variant="secondary">
              Browse Plants
            </Button>
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <Card>
            <CardHeader>
              <Search className="w-10 h-10 text-primary mb-2" />
              <CardTitle>Search Plants</CardTitle>
              <CardDescription>
                Find plants by name or ailment they treat
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/plants">
                <Button variant="outline" className="w-full">View All Plants</Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <PlusCircle className="w-10 h-10 text-primary mb-2" />
              <CardTitle>Add Plant</CardTitle>
              <CardDescription>
                Share your knowledge with the community
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/contribute">
                <Button variant="outline" className="w-full">Contribute</Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <BookOpen className="w-10 h-10 text-primary mb-2" />
              <CardTitle>Resources</CardTitle>
              <CardDescription>
                Download guides and pamphlets
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/resources">
                <Button variant="outline" className="w-full">Download</Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="bg-muted/50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">About This Project</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            This database documents local herbal plants and their traditional uses, compiled through 
            Community Service Program fieldwork. Each entry includes preparation methods, medicinal 
            uses, and important safety information.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
