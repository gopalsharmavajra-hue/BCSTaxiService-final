import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { Calendar as CalendarIcon, MapPin, Car, Users, Clock, ArrowRight } from "lucide-react";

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
  pickup: z.string().min(2, { message: "Pickup location required" }),
  drop: z.string().min(2, { message: "Drop location required" }),
  date: z.date({ required_error: "Date is required" }),
  time: z.string().min(1, { message: "Time is required" }),
  vehicle: z.string().min(1, { message: "Vehicle type required" }),
  passengers: z.string().min(1, { message: "Passengers required" }),
});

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
    <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 w-full max-w-5xl mx-auto relative z-10 mt-4 lg:-mt-24 border-t-8 border-primary">
      <div className="mb-6 text-center border-b border-gray-100 pb-4">
        <h3 className="text-2xl md:text-3xl font-bold text-secondary flex items-center justify-center gap-2">
          <Car className="w-6 h-6 text-primary" /> Book Your Taxi
        </h3>
        <p className="text-gray-500 text-sm mt-1">Best Rates • On-Time Service • Clean Cars</p>
      </div>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-6">
          
          {/* Pickup */}
          <FormField
            control={form.control}
            name="pickup"
            render={({ field }) => (
              <FormItem className="col-span-1 sm:col-span-2 lg:col-span-2">
                <FormLabel className="text-xs font-bold text-gray-500 uppercase tracking-wider">From</FormLabel>
                <FormControl>
                  <div className="relative group">
                    <MapPin className="absolute left-3 top-3 h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                    <Input placeholder="Pickup City / Area" className="pl-10 bg-gray-50 border-gray-200 focus:border-primary focus:ring-primary h-11" {...field} />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Drop */}
          <FormField
            control={form.control}
            name="drop"
            render={({ field }) => (
              <FormItem className="col-span-1 sm:col-span-2 lg:col-span-2">
                <FormLabel className="text-xs font-bold text-gray-500 uppercase tracking-wider">To</FormLabel>
                <FormControl>
                  <div className="relative group">
                    <MapPin className="absolute left-3 top-3 h-5 w-5 text-red-500 group-hover:scale-110 transition-transform" />
                    <Input placeholder="Drop City / Area" className="pl-10 bg-gray-50 border-gray-200 focus:border-primary focus:ring-primary h-11" {...field} />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Date */}
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel className="text-xs font-bold text-gray-500 uppercase tracking-wider">Date</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "pl-10 text-left font-normal bg-gray-50 border-gray-200 hover:bg-gray-100 h-11 relative w-full",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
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
                      disabled={(date) =>
                        date < new Date()
                      }
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Time */}
          <FormField
            control={form.control}
            name="time"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs font-bold text-gray-500 uppercase tracking-wider">Time</FormLabel>
                <FormControl>
                  <div className="relative">
                     <Clock className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                    <Input type="time" className="pl-10 bg-gray-50 border-gray-200 focus:border-primary focus:ring-primary h-11" {...field} />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Vehicle */}
          <FormField
            control={form.control}
            name="vehicle"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs font-bold text-gray-500 uppercase tracking-wider">Vehicle</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="bg-gray-50 border-gray-200 focus:border-primary focus:ring-primary h-11">
                      <div className="flex items-center gap-2">
                        <Car className="w-4 h-4 text-gray-500" />
                        <SelectValue placeholder="Select Type" />
                      </div>
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="sedan">Sedan</SelectItem>
                    <SelectItem value="suv">SUV</SelectItem>
                    <SelectItem value="premium">Premium</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Passengers */}
          <FormField
            control={form.control}
            name="passengers"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs font-bold text-gray-500 uppercase tracking-wider">Passengers</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="bg-gray-50 border-gray-200 focus:border-primary focus:ring-primary h-11">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-gray-500" />
                        <SelectValue placeholder="Count" />
                      </div>
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                      <SelectItem key={num} value={num.toString()}>
                        {num} {num === 1 ? 'Person' : 'People'}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="col-span-1 sm:col-span-2 lg:col-span-4 mt-2">
            <Button type="submit" className="w-full bg-primary text-secondary font-bold text-lg hover:bg-primary/90 h-14 shadow-xl shadow-primary/20 rounded-xl flex items-center justify-center gap-2 group">
              Book Your Ride Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
