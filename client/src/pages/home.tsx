import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { 
  Camera, 
  CheckSquare, 
  FileText, 
  Image as ImageIcon, 
  Users, 
  LayoutDashboard, 
  HardHat, 
  Hammer, 
  Wrench, 
  Truck, 
  Plug,
  PaintBucket,
  Ruler,
  Apple,
  Smartphone,
  Mail,
  ChevronDown,
  FolderOpen
} from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

// Assets
import logo from "@assets/edited-20251206_1123_BlueCollarCam_App_Logo_remix_01kbtay1rjfm_1770932480085.jpg";
import screenProjects from "@assets/IMG_8756_1770934027087.png";
import screenHero from "@assets/IMG_8755_1770934117502.png";
import screenFiles from "@assets/IMG_8757_1770934301828.png";
import screenGallery from "@assets/IMG_8763_1770932544170.png";
import screenTasks from "@assets/IMG_8761_1770932544171.png";
import screenChecklist from "@assets/IMG_8762_1770932544170.png";

// --- CONFIGURATION ---
// 1. Go to https://formspree.io and create a free form.
// 2. Paste your Form ID below (e.g., "xnayrby")
const FORMSPREE_ID = ""; 
// ---------------------

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  industry: z.string().min(1, "Please select an industry"),
  otherIndustry: z.string().optional(),
});

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

const industries = [
  "General Construction",
  "Plumbing",
  "Electrical",
  "HVAC",
  "Landscaping",
  "Painting",
  "Roofing",
  "Carpentry",
  "Masonry",
  "Flooring",
  "Welding",
  "Other"
];

export default function Home() {
  const { toast } = useToast();
  const [isOtherIndustry, setIsOtherIndustry] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [, setLocation] = useLocation();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      industry: "",
      otherIndustry: "",
    },
  });

  const loginForm = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    // 1. Store locally for testing/demo purposes
    const newLead = {
      id: crypto.randomUUID(),
      ...values,
      timestamp: new Date().toISOString()
    };
    
    const existingLeads = JSON.parse(localStorage.getItem("leads") || "[]");
    localStorage.setItem("leads", JSON.stringify([...existingLeads, newLead]));

    // 2. Send to Formspree for real production data (if ID is configured)
    if (FORMSPREE_ID) {
      try {
        const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(values)
        });

        if (response.ok) {
          toast({
            title: "Success!",
            description: "Your info has been sent. Check your email/Formspree dashboard.",
          });
          form.reset();
        } else {
          toast({
            title: "Something went wrong",
            description: "Please try again later.",
            variant: "destructive"
          });
        }
      } catch (error) {
        toast({
          title: "Network Error",
          description: "Could not connect to the server.",
          variant: "destructive"
        });
      }
    } else {
      // If no ID is configured, just show success for the local demo
      toast({
        title: "Demo Mode",
        description: "Lead saved locally. To receive real emails, add your Formspree ID to the code.",
      });
      form.reset();
    }
  }

  function onLoginSubmit(values: z.infer<typeof loginSchema>) {
    if (values.username === "john" && values.password === "getaccess") {
      sessionStorage.setItem("admin_auth", "true");
      setIsLoginOpen(false);
      setLocation("/getaccess");
      toast({
        title: "Access Granted",
        description: "Welcome back, John.",
      });
    } else {
      toast({
        title: "Access Denied",
        description: "Invalid credentials.",
        variant: "destructive",
      });
    }
  }

  const handleIndustryChange = (value: string) => {
    setIsOtherIndustry(value === "Other");
    form.setValue("industry", value);
  };

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src={logo} 
              alt="BlueCollarCam Logo" 
              className="h-10 w-10 rounded-lg shadow-lg ring-1 ring-white/20" 
            />
            <span className="font-display font-bold text-xl tracking-wider text-white">
              BlueCollar<span className="text-primary">Cam</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4">
             <Button 
              variant="outline"
              onClick={() => window.open("https://bluecollarcam-production.up.railway.app/dashboard", "_blank")}
              className="border-white/20 text-white hover:bg-white/10"
            >
              Login
            </Button>
            <Button 
              onClick={() => document.getElementById("signup")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold"
            >
              Get Early Access
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(35,100,255,0.1),transparent_70%)] pointer-events-none" />
        
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Coming Soon to iOS & Android
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              BUILT FOR THE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">TRADES</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg">
              The all-in-one job site documentation and management tool. 
              Snap photos, track rough-ins, manage checklists, and keep your crew on track.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                size="lg" 
                onClick={() => document.getElementById("signup")?.scrollIntoView({ behavior: "smooth" })}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg h-14 px-8"
              >
                Get Early Access
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="font-bold text-lg h-14 px-8 border-white/20 hover:bg-white/5"
                onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
              >
                See Features
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden md:block"
          >
            <div className="relative z-10 mx-auto w-[280px] rotate-[-5deg] hover:rotate-0 transition-transform duration-500">
              <img 
                src={screenHero} 
                alt="App Screenshot" 
                className="rounded-[2.5rem] border-[8px] border-neutral-900 shadow-2xl shadow-black/50"
              />
            </div>
            <div className="absolute top-10 right-10 z-0 w-[280px] rotate-[10deg] opacity-60 blur-[1px]">
               <img 
                src={screenGallery} 
                alt="App Screenshot" 
                className="rounded-[2.5rem] border-[8px] border-neutral-800 shadow-xl"
              />
            </div>
          </motion.div>
        </div>
      </header>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-white/5 border-y border-white/10">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-white">EVERYTHING YOU NEED ON SITE</h2>
            <p className="text-muted-foreground text-lg">
              Designed by tradesmen, for tradesmen. No fluff, just the tools you need to get the job done right.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard 
              icon={<LayoutDashboard className="w-8 h-8 text-primary" />}
              title="Project Hub"
              description="Keep all your job details, schedules, and crew info in one organized place."
              image={screenProjects}
            />
            <FeatureCard 
              icon={<CheckSquare className="w-8 h-8 text-primary" />}
              title="Smart Checklists"
              description="Ensure quality control with customizable checklist that you can save and load for the next job."
              image={screenChecklist}
            />
            <FeatureCard 
              icon={<ImageIcon className="w-8 h-8 text-primary" />}
              title="Client Photo Gallery"
              description="Keep clients up to date with temp photo galleries with custom company branding."
              image={screenGallery}
            />
            <FeatureCard 
              icon={<FileText className="w-8 h-8 text-primary" />}
              title="Detailed Task List"
              description="Assign tasks, track progress, and communicate with your team instantly."
              image={screenTasks}
            />
            <FeatureCard 
              icon={<FolderOpen className="w-8 h-8 text-primary" />}
              title="Field File Access"
              description="Upload, organize, and instantly access blueprints, permits, contracts, and documents from anywhere on the jobsite."
              image={screenFiles}
            />
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 overflow-hidden">
        <div className="container mx-auto px-4 mb-10">
          <h2 className="text-2xl font-bold text-center text-muted-foreground uppercase tracking-widest">
            Built for your trade
          </h2>
        </div>
        <div className="relative flex overflow-x-hidden group">
          <div className="animate-marquee whitespace-nowrap flex gap-12 px-12">
            {[...industries, ...industries].map((ind, i) => (
              <div key={i} className="flex items-center gap-3 text-2xl md:text-4xl font-bold text-white/20 font-display uppercase">
                {ind === "Plumbing" && <Wrench className="w-8 h-8" />}
                {ind === "Electrical" && <Plug className="w-8 h-8" />}
                {ind === "Painting" && <PaintBucket className="w-8 h-8" />}
                {ind === "Carpentry" && <Hammer className="w-8 h-8" />}
                {ind === "General Construction" && <HardHat className="w-8 h-8" />}
                <span>{ind}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sign Up Section */}
      <section id="signup" className="py-24 bg-gradient-to-b from-transparent to-black/40">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-card border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
            <div className="grid md:grid-cols-2">
              <div className="p-8 md:p-12 space-y-8 flex flex-col justify-center">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">GET STARTED</h2>
                  <p className="text-muted-foreground">
                    Be the first to try BlueCollarCam. Sign up for early access and updates.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-white/5 flex items-center justify-center">
                      <Apple className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white">iOS App</h3>
                      <p className="text-sm text-muted-foreground">Coming Soon</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-white/5 flex items-center justify-center">
                      <Smartphone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white">Android App</h3>
                      <p className="text-sm text-muted-foreground">Coming Soon</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 p-8 md:p-12 border-t md:border-t-0 md:border-l border-white/10">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground">Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} className="bg-background/50 border-white/10 h-12" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="industry"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground">Industry</FormLabel>
                          <Select onValueChange={handleIndustryChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-background/50 border-white/10 h-12">
                                <SelectValue placeholder="Select your trade" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {industries.map((industry) => (
                                <SelectItem key={industry} value={industry}>
                                  {industry}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {isOtherIndustry && (
                      <FormField
                        control={form.control}
                        name="otherIndustry"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-foreground">Specify Industry</FormLabel>
                            <FormControl>
                              <Input placeholder="E.g. Solar Installation" {...field} className="bg-background/50 border-white/10 h-12" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground">Email Address</FormLabel>
                          <FormControl>
                            <Input placeholder="john@company.com" {...field} className="bg-background/50 border-white/10 h-12" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg">
                      Get Early Access
                    </Button>
                  </form>
                </Form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/50 border-t border-white/10 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <img 
                src={logo} 
                alt="BlueCollarCam Logo" 
                className="h-8 w-8 rounded opacity-80" 
              />
              <span className="font-display font-bold text-lg text-white/80">
                BlueCollar<span className="text-primary">Cam</span>
              </span>
            </div>
            
            <div className="text-center md:text-right space-y-2">
              <a href="mailto:john@bluecollarcam.com" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors justify-center md:justify-end">
                <Mail className="w-4 h-4" />
                john@bluecollarcam.com
              </a>
              <p className="text-sm text-white/30">
                Questions? Suggestions? Integrations? Drop us a line.
              </p>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/5 text-center text-sm text-white/30">
            <p>
              Powered b<span 
                className="cursor-default select-none hover:text-white/50 transition-colors"
                onClick={() => setIsLoginOpen(true)}
              >y</span> BlueCollarCam © {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </footer>

      {/* Hidden Login Dialog */}
      <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
        <DialogContent className="bg-card border-white/10 sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Restricted Access</DialogTitle>
          </DialogHeader>
          <Form {...loginForm}>
            <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-4">
              <FormField
                control={loginForm.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Username</FormLabel>
                    <FormControl>
                      <Input {...field} className="bg-background/50 border-white/10" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={loginForm.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input type="password" {...field} className="bg-background/50 border-white/10" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold">
                Access
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function FeatureCard({ icon, title, description, image }: { icon: React.ReactNode, title: string, description: string, image: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-card/50 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:border-primary/50 transition-colors group"
    >
      <div className="p-6 space-y-4">
        <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-white font-display uppercase">{title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
      </div>
      <div className="mt-4 mx-6 mb-6 rounded-lg overflow-hidden border border-white/5 opacity-80 group-hover:opacity-100 transition-opacity">
        <img src={image} alt={title} className="w-full h-auto object-contain hover:scale-105 transition-transform duration-500" />
      </div>
    </motion.div>
  );
}
