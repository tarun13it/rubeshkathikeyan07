"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Phone, Wrench, AlertTriangle, Car } from "lucide-react";

interface RoadsideAssistanceDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function RoadsideAssistanceDialog({ isOpen, onOpenChange }: RoadsideAssistanceDialogProps) {
  const helplines = [
      { name: "General Roadside Support", number: "1800-100-1234", icon: AlertTriangle },
      { name: "Towing Service", number: "1800-200-5678", icon: Car },
      { name: "Tire & Battery Service", number: "1800-300-9876", icon: Wrench },
  ];

  const handleCall = (phoneNumber: string) => {
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-destructive" />
            Roadside Assistance
          </DialogTitle>
          <DialogDescription>
            A problem has been detected with your vehicle. Please use the helpline numbers below for support.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
            {helplines.map((helpline, index) => (
                 <div key={index} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                    <div className="flex items-center gap-4">
                        <helpline.icon className="w-5 h-5 text-primary" />
                        <div>
                            <p className="font-semibold">{helpline.name}</p>
                            <p className="text-sm text-muted-foreground">{helpline.number}</p>
                        </div>
                    </div>
                    <Button size="sm" onClick={() => handleCall(helpline.number)}>
                        <Phone className="mr-2 h-4 w-4" />
                        Call
                    </Button>
                </div>
            ))}
        </div>
        
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
