"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import type { ChargingStation } from "@/lib/types";
import { Map, MapPin, Zap, Clock, DollarSign, Navigation, Plug, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ChargingStationsProps {
  stations: ChargingStation[];
  onSelectStation: (station: ChargingStation) => void;
}

type SortOption = "distance" | "rating" | "availability";

const USD_TO_INR_RATE = 83;

export function ChargingStations({ stations, onSelectStation }: ChargingStationsProps) {
  const [sortBy, setSortBy] = useState<SortOption>("distance");

  const sortedStations = useMemo(() => {
    return [...stations].sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return b.rating - a.rating;
        case "availability":
          return b.availability.available - a.availability.available;
        case "distance":
        default:
          return a.distance - b.distance;
      }
    });
  }, [stations, sortBy]);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle className="flex items-center gap-2">
                    <Map className="w-6 h-6" />
                    Charging Stations
                </CardTitle>
                <CardDescription>Find and navigate to the nearest charger.</CardDescription>
            </div>
            <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
                <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="distance">Distance</SelectItem>
                    <SelectItem value="rating">Rating</SelectItem>
                    <SelectItem value="availability">Available</SelectItem>
                </SelectContent>
            </Select>
        </div>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4 p-0">
        <div className="px-6">
          <div className="aspect-video w-full bg-muted rounded-lg overflow-hidden relative">
            <Image
              src="https://api.mapbox.com/styles/v1/mapbox/dark-v10/static/-74.0060,40.7128,12/800x600?access_token=pk.eyJ1IjoiZmVybmJhbWFpIiwiYSI6ImNsam53Z3Q4ODBlb2czbXFzODM3Y2E2N3kifQ.DRp0_k-kS152i__s91i1cQ"
              alt="Map of nearby charging stations"
              layout="fill"
              objectFit="cover"
              data-ai-hint="map city"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <p className="absolute bottom-2 left-3 text-white font-semibold">Map View</p>
          </div>
        </div>

        <ScrollArea className="flex-grow h-96">
            <div className="px-6 space-y-4">
          {sortedStations.map((station) => (
            <Card
              key={station.id}
              className="hover:bg-accent/50 transition-colors cursor-pointer"
              onClick={() => onSelectStation(station)}
            >
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">{station.name}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {station.distance} km away
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`flex items-center gap-1.5 text-sm font-medium ${station.availability.available > 0 ? "text-green-400" : "text-red-400"}`}>
                        <Zap className="w-4 h-4" />
                        <span>{station.availability.available}/{station.availability.total}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm font-medium text-amber-400">
                        <Star className="w-4 h-4 fill-current" />
                        <span>{station.rating.toFixed(1)}</span>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground mt-2 space-y-1">
                    <p className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5" /> {station.chargerType}</p>
                    <div className="flex items-center gap-1.5"><Plug className="w-3.5 h-3.5" /> 
                        <div className="flex flex-wrap gap-1">
                            {station.connectorTypes.map(type => <Badge key={type} variant="secondary">{type}</Badge>)}
                        </div>
                    </div>
                    <p className="flex items-center gap-1.5"><DollarSign className="w-3.5 h-3.5" /> ₹{(station.price * USD_TO_INR_RATE).toFixed(2)} / kWh</p>
                    <p className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {station.hours}</p>
                </div>
                <Button variant="outline" size="sm" className="mt-3 w-full">
                    <Navigation className="mr-2 h-4 w-4" />
                    Select & Navigate
                </Button>
              </CardContent>
            </Card>
          ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
