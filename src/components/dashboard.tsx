
"use client";

import { useState, useEffect } from "react";
import type { ChargingStation, TirePressureData, AirStation } from "@/lib/types";
import { BatteryStatus } from "./battery-status";
import { TirePressure } from "./tire-pressure";
import { ChargingStations } from "./charging-stations";
import { PaymentDialog } from "./payment-dialog";
import { VehicleAlerts } from "./vehicle-alerts";
import { RoadsideAssistanceDialog } from "./roadside-assistance-dialog";
import { Zap, Wind, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AirStations } from "./air-stations";
import { AirPaymentDialog } from "./air-payment-dialog";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";


const INITIAL_TIRE_PRESSURES: TirePressureData[] = [
  { id: "fl", name: "Front Left", pressure: 35 },
  { id: "fr", name: "Front Right", pressure: 35 },
  { id: "rl", name: "Rear Left", pressure: 36 },
  { id: "rr", name: "Rear Right", pressure: 36 },
];

const MOCK_STATIONS: ChargingStation[] = [
  { id: 1, name: "Downtown Supercharge", distance: 4.0, rating: 4.8, chargerType: "DC Fast", connectorTypes: ["CCS", "CHAdeMO"], availability: { available: 3, total: 4 }, price: 0.45, hours: "24/7" },
  { id: 2, name: "Mall Charger Hub", distance: 8.2, rating: 4.2, chargerType: "AC", connectorTypes: ["Type 2"], availability: { available: 8, total: 10 }, price: 0.30, hours: "6am - 11pm" },
  { id: 3, name: "Highway Rest Stop EV", distance: 20.6, rating: 4.5, chargerType: "Tesla Supercharger", connectorTypes: ["NACS"], availability: { available: 5, total: 8 }, price: 0.50, hours: "24/7" },
  { id: 4, name: "City Park Charging", distance: 1.9, rating: 3.9, chargerType: "AC", connectorTypes: ["Type 2", "J1772"], availability: { available: 1, total: 2 }, price: 0.25, hours: "24/7" },
];

const MOCK_AIR_STATIONS: AirStation[] = [
    { id: 1, name: "Express Air Fill", distance: 2.5, rating: 4.5, hours: "24/7", price: 0.10 },
    { id: 2, name: "Service Station Air", distance: 5.1, rating: 4.0, hours: "7am - 10pm", price: 0.12 },
    { id: 3, name: "Highway Tire Stop", distance: 15.0, rating: 4.7, hours: "24/7", price: 0.08 },
];


const LOW_CHARGE_THRESHOLD = 16;
const RECOMMENDED_PRESSURE = { min: 32, max: 38 };

const getPressureStatus = (pressure: number) => {
    if (pressure < RECOMMENDED_PRESSURE.min - 5 || pressure > RECOMMENDED_PRESSURE.max + 5) return "critical";
    if (pressure < RECOMMENDED_PRESSURE.min) return "low";
    if (pressure > RECOMMENDED_PRESSURE.max) return "high";
    return "normal";
};

interface DashboardProps {
  userIdentifier: string | null;
}

export function Dashboard({ userIdentifier }: DashboardProps) {
  const [charge, setCharge] = useState(82);
  const [range, setRange] = useState(338);
  const [tirePressures, setTirePressures] = useState<TirePressureData[]>(INITIAL_TIRE_PRESSURES);
  const [selectedStation, setSelectedStation] = useState<ChargingStation | null>(null);
  const [selectedAirStation, setSelectedAirStation] = useState<AirStation | null>(null);
  const [isAssistanceOpen, setAssistanceOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string | undefined>(undefined);
  const router = useRouter();


  useEffect(() => {
    const batteryDrainInterval = setInterval(() => {
      setCharge(prev => Math.max(0, prev - 1));
      setRange(prev => Math.max(0, prev - 4));
    }, 15000); // Drain every 15 seconds

    const pressureUpdateInterval = setInterval(() => {
        setTirePressures(prev => prev.map(tire => ({
            ...tire,
            pressure: parseFloat((tire.pressure + (Math.random() - 0.5) * 0.1).toFixed(1))
        })));
    }, 20000); // Update every 20 seconds

    return () => {
      clearInterval(batteryDrainInterval);
      clearInterval(pressureUpdateInterval);
    };
  }, []);

  const isLowCharge = charge < LOW_CHARGE_THRESHOLD;
  const abnormalTires = tirePressures.filter(p => getPressureStatus(p.pressure) !== 'normal');
  const hasAlerts = isLowCharge || abnormalTires.length > 0;

  useEffect(() => {
    if (hasAlerts) {
      const timer = setTimeout(() => setAssistanceOpen(true), 1000); // Open dialog after a short delay
      return () => clearTimeout(timer);
    } else {
        setAssistanceOpen(false);
    }
  }, [hasAlerts]);

  const handleLogout = () => {
    localStorage.removeItem("ev-assistant-user");
    router.push("/login");
  };
  
  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return "Good Morning";
    if (hours < 18) return "Good Afternoon";
    return "Good Evening";
  }

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }


  return (
    <div className="min-h-screen bg-background text-foreground p-4 sm:p-6 lg:p-8">
      <header className="mb-8 flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">
             {getGreeting()}, {userIdentifier && userIdentifier.split('@')[0]}!
            </h1>
            <p className="text-muted-foreground">Welcome to your smart driving companion.</p>
        </div>
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar>
                        <AvatarImage src={`https://i.pravatar.cc/150?u=${userIdentifier}`} alt={userIdentifier || 'User'} />
                        <AvatarFallback>{userIdentifier ? getInitials(userIdentifier) : 'U'}</AvatarFallback>
                    </Avatar>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">My Account</p>
                        <p className="text-xs leading-none text-muted-foreground">
                            {userIdentifier}
                        </p>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
      </header>

      <div className="space-y-6">
        <VehicleAlerts charge={charge} pressures={tirePressures} />

        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <div className="lg:col-span-2 xl:col-span-3 grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-1">
                  <BatteryStatus charge={charge} range={range} />
              </div>
              <div className="xl:col-span-2">
                   <TirePressure pressures={tirePressures} />
              </div>
          </div>
          <div className={cn("lg:col-span-1 xl:col-span-1 rounded-lg", {
              "animate-pulse ring-2 ring-offset-2 ring-offset-background ring-destructive": isLowCharge
          })}>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full h-full flex flex-col">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="charging"><Zap className="mr-2"/> Charging</TabsTrigger>
                <TabsTrigger value="air"><Wind className="mr-2"/> Air</TabsTrigger>
              </TabsList>
              {!activeTab && (
                 <Card className="h-full flex flex-col mt-2">
                    <CardContent className="flex-grow flex items-center justify-center">
                        <div className="text-center text-muted-foreground">
                            <p>Please select a service above.</p>
                            <p className="text-sm">Do you need to charge your vehicle or fill your tires?</p>
                        </div>
                    </CardContent>
                </Card>
              )}
              <TabsContent value="charging" className="flex-grow mt-2">
                <ChargingStations stations={MOCK_STATIONS} onSelectStation={setSelectedStation} />
              </TabsContent>
              <TabsContent value="air" className="flex-grow mt-2">
                <AirStations stations={MOCK_AIR_STATIONS} onSelectStation={setSelectedAirStation} />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      <PaymentDialog
        station={selectedStation}
        isOpen={!!selectedStation}
        onOpenChange={() => setSelectedStation(null)}
      />
       <AirPaymentDialog
        station={selectedAirStation}
        isOpen={!!selectedAirStation}
        onOpenChange={() => setSelectedAirStation(null)}
      />
      <RoadsideAssistanceDialog 
        isOpen={isAssistanceOpen}
        onOpenChange={setAssistanceOpen}
      />
    </div>
  );
}
