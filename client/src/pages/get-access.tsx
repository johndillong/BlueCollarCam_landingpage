import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lock } from "lucide-react";

type Lead = {
  id: string;
  name: string;
  email: string;
  industry: string;
  timestamp: string;
};

export default function GetAccess() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Check session storage for auth
    const auth = sessionStorage.getItem("admin_auth");
    if (auth === "true") {
      setIsAuthenticated(true);
      // Load leads from local storage
      const storedLeads = JSON.parse(localStorage.getItem("leads") || "[]");
      setLeads(storedLeads);
    } else {
      // If not authenticated, redirect home (or show denied message)
      setLocation("/"); 
    }
  }, [setLocation]);

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold font-display text-white">Early Access Leads</h1>
          <Button 
            variant="outline" 
            onClick={() => {
              sessionStorage.removeItem("admin_auth");
              setLocation("/");
            }}
          >
            Logout
          </Button>
        </div>

        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4 mb-8">
          <p className="text-yellow-500 font-medium flex items-center gap-2">
            <span className="text-xl">⚠️</span>
            Note: This page only shows leads collected on THIS device (Local Storage).
          </p>
          <p className="text-muted-foreground mt-1 ml-9">
            To view leads from all users/devices, please check your Formspree dashboard or email inbox.
          </p>
        </div>

        <Card className="bg-card border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-primary" />
              Collected Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            {leads.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                No leads collected yet.
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="border-white/10 hover:bg-white/5">
                    <TableHead className="text-primary">Name</TableHead>
                    <TableHead className="text-primary">Email</TableHead>
                    <TableHead className="text-primary">Industry</TableHead>
                    <TableHead className="text-primary">Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leads.map((lead) => (
                    <TableRow key={lead.id} className="border-white/10 hover:bg-white/5">
                      <TableCell className="font-medium">{lead.name}</TableCell>
                      <TableCell>{lead.email}</TableCell>
                      <TableCell>{lead.industry}</TableCell>
                      <TableCell>{new Date(lead.timestamp).toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
