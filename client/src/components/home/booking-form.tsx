import FloatingWhatsApp from "@/components/ui/floating-whatsapp";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import {
  Calendar as CalendarIcon,
  MapPin,
  Car,
  Users,
  Clock,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  pickup: z.string().min(1, { message: "Pickup location required" }),
  drop: z.string().min(1, { message: "Drop location required" }),
  date: z.date({ required_error: "Date is required" }),
  time: z.string().min(1, { message: "Time is required" }),
  vehicle: z.string().min(1, { message: "Vehicle type required" }),
  passengers: z.string().min(1, { message: "Passengers required" }),
});

const locations = [
  "Nashik",
  "Mumbai",
  "Pune",
  "Shirdi",
  "Trimbakeshwar",
  "Igatpuri",
  "Thane",
  "Kalyan",
  "Aurangabad",
  "Mumbai Airport (CSIA)",
  "Pune Airport (PNQ)",
];

export function BookingForm() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      pickup: "",
      drop: "",
      time: "",
      vehicle: "",
      passengers: "1",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Booking Request Sent!",
      description: "We will contact you shortly to confirm your ride.",
    });
  }

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 w-full max-w-6xl mx-auto relative z-10 mt-4 lg:-mt-14 border-t-8 border-primary">
      <div className="mb-8 text-center border-b border-gray-100 pb-4">
        <h3 className="text-2xl md:text-3xl font-bold text-secondary flex items-center justify-center gap-2">
          <Car className="w-6 h-6 text-primary" /> Book Your Taxi
        </h3>
        <p className="text-gray-500 text-sm mt-1">
          Best Rates • On-Time Service • Clean Cars
        </p>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6"
        >
          {/* Row 1: Pickup (6 cols) and Drop (6 cols) */}
          <div className="col-span-1 md:col-span-6">
            <FormField
              control={form.control}
              name="pickup"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold text-gray-500 uppercase tracking-wider pl-1">
                    From
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="bg-gray-50 border-gray-200 focus:border-primary focus:ring-primary h-12 text-base">
                        <div className="flex items-center gap-3 w-full">
                          <MapPin className="w-5 h-5 text-primary shrink-0" />
                          <SelectValue placeholder="Select Pickup Location" />
                        </div>
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {locations.map((loc) => (
                        <SelectItem key={loc} value={loc}>
                          {loc}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="col-span-1 md:col-span-6">
            <FormField
              control={form.control}
              name="drop"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold text-gray-500 uppercase tracking-wider pl-1">
                    To
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="bg-gray-50 border-gray-200 focus:border-primary focus:ring-primary h-12 text-base">
                        <div className="flex items-center gap-3 w-full">
                          <MapPin className="w-5 h-5 text-red-500 shrink-0" />
                          <SelectValue placeholder="Select Drop Location" />
                        </div>
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {locations.map((loc) => (
                        <SelectItem key={loc} value={loc}>
                          {loc}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Row 2: Date (3), Time (3), Vehicle (3), Passengers (3) */}
          <div className="col-span-1 md:col-span-3">
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="text-xs font-bold text-gray-500 uppercase tracking-wider pl-1">
                    Date
                  </FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "pl-10 text-left font-normal bg-gray-50 border-gray-200 hover:bg-gray-100 h-12 relative w-full text-base",
                            !field.value && "text-muted-foreground",
                          )}
                        >
                          <CalendarIcon className="absolute left-3 top-3.5 h-5 w-5 text-gray-500" />
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => date < new Date()}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="col-span-1 md:col-span-3">
            <FormField
              control={form.control}
              name="time"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold text-gray-500 uppercase tracking-wider pl-1">
                    Time
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Clock className="absolute left-3 top-3.5 h-5 w-5 text-gray-500" />
                      <Input
                        type="time"
                        className="pl-10 bg-gray-50 border-gray-200 focus:border-primary focus:ring-primary h-12 text-base"
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="col-span-1 md:col-span-3">
            <FormField
              control={form.control}
              name="vehicle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold text-gray-500 uppercase tracking-wider pl-1">
                    Vehicle
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="bg-gray-50 border-gray-200 focus:border-primary focus:ring-primary h-12 text-base">
                        <div className="flex items-center gap-2">
                          <Car className="w-5 h-5 text-gray-500" />
                          <SelectValue placeholder="Type" />
                        </div>
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="swift dzire">Swift Dzire</SelectItem>
                      <SelectItem value="toyota etios">Toyota Etios</SelectItem>
                      <SelectItem value="honda city ">Honda City </SelectItem>
                      <SelectItem value="maruti ertiga ">
                        Maruti Ertiga{" "}
                      </SelectItem>
                      <SelectItem value="innova crysta ">
                        Innova Crysta{" "}
                      </SelectItem>
                      <SelectItem value="innova hycross  ">
                        Innova Hycross{" "}
                      </SelectItem>
                      <SelectItem value="force urbania">
                        Force Urbania(16+1 Seater){" "}
                      </SelectItem>
                      <SelectItem value="tata winger">
                        Tata Winger (10 Seater)
                      </SelectItem>
                      <SelectItem value="force urbania">
                        Tata Winger (13 Seater)
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="col-span-1 md:col-span-3">
            <FormField
              control={form.control}
              name="passengers"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold text-gray-500 uppercase tracking-wider pl-1">
                    Passengers
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="bg-gray-50 border-gray-200 focus:border-primary focus:ring-primary h-12 text-base">
                        <div className="flex items-center gap-2">
                          <Users className="w-5 h-5 text-gray-500" />
                          <SelectValue placeholder="Count" />
                        </div>
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                        <SelectItem key={num} value={num.toString()}>
                          {num} {num === 1 ? "Person" : "People"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Submit Button Row */}
          <div className="col-span-1 md:col-span-12 mt-4">
            <Button
              type="submit"
              className="w-full bg-primary text-secondary font-bold text-lg hover:bg-primary/90 h-14 shadow-xl shadow-primary/20 rounded-xl flex items-center justify-center gap-2 group transition-all hover:scale-[1.01]"
            >
              Book Your Ride Now{""}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
