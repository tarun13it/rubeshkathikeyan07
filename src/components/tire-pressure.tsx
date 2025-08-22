"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { TirePressureData } from "@/lib/types";
import { cn } from "@/lib/utils";

const RECOMMENDED_PRESSURE = { min: 32, max: 38 };

function getPressureStatus(pressure: number): "normal" | "low" | "high" | "critical" {
  if (pressure < RECOMMENDED_PRESSURE.min - 5 || pressure > RECOMMENDED_PRESSURE.max + 5) return "critical";
  if (pressure < RECOMMENDED_PRESSURE.min) return "low";
  if (pressure > RECOMMENDED_PRESSURE.max) return "high";
  return "normal";
}

interface TirePressureProps {
  pressures: TirePressureData[];
}

interface TireDisplayProps {
    name: string;
    pressure: number;
}

function TireDisplay({ name, pressure }: TireDisplayProps) {
    const status = getPressureStatus(pressure);
    return (
        <div className="flex flex-col items-center gap-1 p-2 rounded-lg bg-secondary/50 border">
            <span className="text-xs text-muted-foreground">{name}</span>
            <span className="text-lg font-bold">{pressure.toFixed(1)}</span>
            <div className="flex items-center gap-2">
                <span className="text-xs font-semibold">PSI</span>
                 <div className={cn("w-2 h-2 rounded-full", {
                    "bg-green-500": status === 'normal',
                    "bg-yellow-500": status === 'low' || status === 'high',
                    "bg-red-500": status === 'critical'
                })} />
            </div>
        </div>
    )
}

export function TirePressure({ pressures }: TirePressureProps) {
  const getTire = (id: TirePressureData['id']) => pressures.find(p => p.id === id) || { pressure: 0, name: '' };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Tire Air Pressure</CardTitle>
        <CardDescription>Status for each tire. Recommended: {RECOMMENDED_PRESSURE.min}-{RECOMMENDED_PRESSURE.max} PSI.</CardDescription>
      </CardHeader>
      <CardContent className="flex justify-center items-center h-full pb-6">
        <div className="relative w-40 h-80">
          {/* Car Chassis */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-64 bg-secondary rounded-lg border"></div>

          {/* Tires */}
          <div className="absolute top-4 left-0 -translate-x-full">
            <TireDisplay name="Front Left" pressure={getTire('fl').pressure} />
          </div>
          <div className="absolute top-4 right-0 translate-x-full">
            <TireDisplay name="Front Right" pressure={getTire('fr').pressure} />
          </div>
          <div className="absolute bottom-4 left-0 -translate-x-full">
            <TireDisplay name="Rear Left" pressure={getTire('rl').pressure} />
          </div>
          <div className="absolute bottom-4 right-0 translate-x-full">
            <TireDisplay name="Rear Right" pressure={getTire('rr').pressure} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
