import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText } from "lucide-react";

const Resources = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-primary text-primary-foreground py-12 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-3xl font-bold mb-2">Resources</h1>
          <p className="text-primary-foreground/90">
            Download guides and documentation
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-6 h-6" />
              Downloadable Guides
            </CardTitle>
            <CardDescription>
              PDF pamphlets and reference materials from CSP fieldwork
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-1">Complete Herbal Plant Guide</h3>
                <p className="text-sm text-muted-foreground mb-2">
                  Comprehensive documentation including all plants, preparation methods, 
                  uses, and safety guidelines
                </p>
                <p className="text-xs text-muted-foreground">PDF Format • 2.4 MB</p>
              </div>
              <Button>
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-1">Quick Reference Card</h3>
                <p className="text-sm text-muted-foreground mb-2">
                  One-page summary perfect for printing and field use
                </p>
                <p className="text-xs text-muted-foreground">PDF Format • 450 KB</p>
              </div>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-1">CSP Fieldwork Report</h3>
                <p className="text-sm text-muted-foreground mb-2">
                  Full research documentation and methodology
                </p>
                <p className="text-xs text-muted-foreground">PDF Format • 3.1 MB</p>
              </div>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 p-6 bg-muted/50 rounded-lg">
          <h2 className="text-xl font-bold mb-4">About CSP Fieldwork</h2>
          <p className="text-muted-foreground mb-4">
            This database was compiled through Community Service Program (CSP) fieldwork, 
            documenting traditional herbal knowledge from local communities.
          </p>
          
        </div>
      </div>
    </div>
  );
};

export default Resources;
