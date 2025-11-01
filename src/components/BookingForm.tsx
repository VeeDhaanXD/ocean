import { motion } from "framer-motion";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Anchor } from "lucide-react";

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    package: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple validation
    if (!formData.name || !formData.email || !formData.date || !formData.package) {
      toast.error("Please fill in all required fields");
      return;
    }

    toast.success("Booking request received! We'll contact you shortly to confirm your voyage.");
    
    // Reset form
    setFormData({
      name: "",
      email: "",
      date: "",
      time: "",
      package: "",
      message: "",
    });
  };

  return (
    <section id="booking" className="py-24 bg-gradient-to-b from-background to-primary/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuMDMiLz48L2c+PC9zdmc+')] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-5xl md:text-6xl font-bold text-foreground mb-4">
            Book Your Voyage
          </h2>
          <p className="font-poppins text-lg text-muted-foreground max-w-2xl mx-auto">
            Reserve your luxury yacht experience today
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <Card className="p-8 md:p-12 shadow-[var(--shadow-luxury)] border-border/50 backdrop-blur-sm bg-card/90">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="font-poppins text-sm font-medium">
                  Full Name *
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Smith"
                  className="font-poppins"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="font-poppins text-sm font-medium">
                  Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  className="font-poppins"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="date" className="font-poppins text-sm font-medium">
                    Preferred Date *
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="font-poppins"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="time" className="font-poppins text-sm font-medium">
                    Time Slot
                  </Label>
                  <Input
                    id="time"
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="font-poppins"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="package" className="font-poppins text-sm font-medium">
                  Select Package *
                </Label>
                <Select value={formData.package} onValueChange={(value) => setFormData({ ...formData, package: value })}>
                  <SelectTrigger className="font-poppins">
                    <SelectValue placeholder="Choose your package" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="silver">Silver Package - 2-hour cruise</SelectItem>
                    <SelectItem value="gold">Gold Package - 5-hour private tour</SelectItem>
                    <SelectItem value="diamond">Diamond Package - Full-day luxury trip</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="font-poppins text-sm font-medium">
                  Special Requests
                </Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Any special requirements or preferences..."
                  className="font-poppins min-h-[120px]"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-accent text-accent-foreground py-4 rounded-full font-poppins font-semibold text-lg hover:shadow-[var(--shadow-gold)] transition-all flex items-center justify-center gap-2"
              >
                Set Sail
                <Anchor className="h-5 w-5" />
              </motion.button>
            </form>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default BookingForm;
