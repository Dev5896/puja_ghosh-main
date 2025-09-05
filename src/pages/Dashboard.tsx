
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import FilmDashboard from "../components/dashboard/FilmDashboard";
import MusicDashboard from "../components/dashboard/MusicDashboard";
import StoreDashboard from "../components/dashboard/StoreDashboard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("film");

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-6">Content Dashboard</h1>
          <p className="text-gray-600 mb-8">Manage your website content</p>
          
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="film">Film Section</TabsTrigger>
              <TabsTrigger value="music">Music Section</TabsTrigger>
              <TabsTrigger value="store">Store Section</TabsTrigger>
            </TabsList>
            
            <TabsContent value="film" className="space-y-4">
              <FilmDashboard />
            </TabsContent>
            
            <TabsContent value="music" className="space-y-4">
              <MusicDashboard />
            </TabsContent>
            
            <TabsContent value="store" className="space-y-4">
              <StoreDashboard />
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
