"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import type { ChargingStation } from "@/lib/types";
import { BHIMIcon, GooglePayIcon, PaytmIcon, PhonePeIcon } from "./icons";
import { CheckCircle, CreditCard, Navigation, X } from "lucide-react";

interface PaymentDialogProps {
  station: ChargingStation | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

const USD_TO_INR_RATE = 83;

export function PaymentDialog({ station, isOpen, onOpenChange }: PaymentDialogProps) {
  const { toast } = useToast();
  const [paymentStep, setPaymentStep] = useState<'selection' | 'confirmation'>('selection');
  const [currency, setCurrency] = useState<'USD' | 'INR'>('USD');

  const handlePayment = () => {
    // Simulate payment processing
    setTimeout(() => {
        setPaymentStep('confirmation');
    }, 1500);
  };
  
  const handleClose = () => {
    onOpenChange(false);
    setTimeout(() => {
        setPaymentStep('selection');
        setCurrency('USD');
    }, 300); // Reset after dialog close animation
  };

  const handleNavigate = () => {
    toast({
        title: "Navigation Started",
        description: `Starting route to ${station?.name}.`,
    });
    handleClose();
  }

  if (!station) return null;
  
  const priceInInr = station.price * USD_TO_INR_RATE;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        {paymentStep === 'selection' ? (
        <>
            <DialogHeader>
                <DialogTitle>Charge at {station.name}</DialogTitle>
                <DialogDescription>Confirm station details and start payment to unlock the charger.</DialogDescription>
            </DialogHeader>
            <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <p><strong>Price:</strong> {currency === 'USD' ? `$${station.price.toFixed(2)}` : `₹${priceInInr.toFixed(2)}`} / kWh</p>
                  <Button variant="outline" size="sm" onClick={() => setCurrency(c => c === 'USD' ? 'INR' : 'USD')}>
                    {currency === 'USD' ? 'Show in INR' : 'Show in USD'}
                  </Button>
                </div>
                <p><strong>Charger:</strong> {station.chargerType}</p>
                <p><strong>Availability:</strong> {station.availability.available} of {station.availability.total} chargers</p>
            </div>
            <Separator />
            <div className="space-y-4">
                <h4 className="font-semibold text-center">Pay with UPI</h4>
                <div className="grid grid-cols-2 gap-4">
                    <Button variant="outline" className="h-16 flex items-center justify-center gap-2" onClick={handlePayment}><GooglePayIcon className="w-6 h-6" /> Google Pay</Button>
                    <Button variant="outline" className="h-16 flex items-center justify-center gap-2" onClick={handlePayment}><PhonePeIcon className="w-6 h-6" /> PhonePe</Button>
                    <Button variant="outline" className="h-16 flex items-center justify-center gap-2" onClick={handlePayment}><PaytmIcon className="h-6" /> Paytm</Button>
                    <Button variant="outline" className="h-16 flex items-center justify-center gap-2" onClick={handlePayment}><BHIMIcon className="w-6 h-6" /> BHIM</Button>
                </div>
            </div>
            <DialogFooter className="sm:justify-start">
                <Button type="button" variant="secondary" onClick={handleClose}>
                    <X className="mr-2 h-4 w-4" /> Cancel
                </Button>
            </DialogFooter>
        </>
        ) : (
        <div className="flex flex-col items-center justify-center text-center p-8">
            <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
            <h2 className="text-2xl font-bold mb-2">Payment Confirmed!</h2>
            <p className="text-muted-foreground mb-4">Your charger is unlocked. A receipt has been sent to your account.</p>
            <p className="text-sm">Transaction ID: <span className="font-mono">{(Math.random() * 1e18).toString(16)}</span></p>
            <Separator className="my-6" />
            <Button className="w-full" onClick={handleNavigate}>
                <Navigation className="mr-2 h-4 w-4" />
                Navigate to Station
            </Button>
             <Button className="w-full mt-2" variant="ghost" onClick={handleClose}>
                Close
            </Button>
        </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
