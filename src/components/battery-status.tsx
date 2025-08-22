"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BatteryCharging, Gauge } from "lucide-react";

interface BatteryStatusProps {
  charge: number;
  range: number;
}

export function BatteryStatus({ charge, range }: BatteryStatusProps) {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BatteryCharging className="w-6 h-6" />
          Battery Status
        </CardTitle>
        <CardDescription>Real-time charge and range estimate.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-center gap-6">
        <div className="flex items-center justify-center gap-4">
          <span className="text-6xl font-bold text-primary">{charge}%</span>
        </div>
        <Progress value={charge} className="w-full h-4" />
        <div className="flex items-center justify-center gap-2 text-xl text-muted-foreground font-medium">
          <Gauge className="w-6 h-6" />
          <span>{range.toFixed(0)} miles remaining</span>
        </div>
      </CardContent>
    </Card>
  );
}
