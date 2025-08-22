"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { TirePressureData } from "@/lib/types";
import { AlertTriangle, BatteryWarning } from "lucide-react";

const LOW_CHARGE_THRESHOLD = 20;
const RECOMMENDED_PRESSURE = { min: 32, max: 38 };

function getPressureStatus(pressure: number): "normal" | "low" | "high" | "critical" {
  if (pressure < RECOMMENDED_PRESSURE.min - 5 || pressure > RECOMMENDED_PRESSURE.max + 5) return "critical";
  if (pressure < RECOMMENDED_PRESSURE.min) return "low";
  if (pressure > RECOMMENDED_PRESSURE.max) return "high";
  return "normal";
}

interface VehicleAlertsProps {
  charge: number;
  pressures: TirePressureData[];
}

export function VehicleAlerts({ charge, pressures }: VehicleAlertsProps) {
  const lowCharge = charge < LOW_CHARGE_THRESHOLD;
  const abnormalTires = pressures.filter(p => getPressureStatus(p.pressure) !== 'normal');

  if (!lowCharge && abnormalTires.length === 0) {
    return null;
  }

  return (
    <div className="grid gap-4">
      {lowCharge && (
        <Alert variant="destructive">
          <BatteryWarning className="h-4 w-4" />
          <AlertTitle>Low Battery Warning</AlertTitle>
          <AlertDescription>
            Battery is at {charge}%. Please find a charging station soon.
          </AlertDescription>
        </Alert>
      )}
      {abnormalTires.length > 0 && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Tire Pressure Alert</AlertTitle>
          <AlertDescription>
            The following tires have abnormal pressure: {abnormalTires.map(t => `${t.name} (${t.pressure.toFixed(1)} PSI)`).join(', ')}. Please check them.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
