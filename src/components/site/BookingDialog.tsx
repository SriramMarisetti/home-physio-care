import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export function BookingDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const condition = String(data.get("condition") || "").trim();
    if (!name || !phone) {
      toast.error("Please enter your name and phone number.");
      return;
    }
    setSubmitting(true);
    const msg = `Hello! I'd like to book a home physiotherapy session.%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0ACondition: ${encodeURIComponent(condition)}`;
    window.open(`https://wa.me/918309299952?text=${msg}`, "_blank");
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Booking request sent! We'll contact you shortly.");
      onOpenChange(false);
    }, 600);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Book Your Appointment</DialogTitle>
          <DialogDescription>
            Fill in your details — our team will confirm your home physiotherapy visit within an hour.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="space-y-2">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" name="name" placeholder="e.g., Ravi Kumar" maxLength={80} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone number</Label>
            <Input id="phone" name="phone" type="tel" placeholder="10-digit mobile" maxLength={15} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="condition">Condition / Concern</Label>
            <Textarea id="condition" name="condition" placeholder="e.g., Knee pain, post-surgery recovery..." maxLength={500} rows={3} />
          </div>
          <Button type="submit" className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground" disabled={submitting}>
            {submitting ? "Sending..." : "Confirm Booking"}
          </Button>
          <p className="text-xs text-muted-foreground text-center">
            By submitting, you agree to be contacted via call or WhatsApp.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
