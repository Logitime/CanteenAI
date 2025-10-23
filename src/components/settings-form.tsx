
"use client";

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { videoData, audiences, locations } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trash, PlusCircle, Video, Server, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "./ui/separator";

const videoSchema = z.object({
  productName: z.string().min(1, "Product name is required"),
  productDescription: z.string().min(1, "Description is required"),
  videoUrl: z.string().url("Must be a valid URL"),
  location: z.string().min(1, "Location is required"),
  target: z.object({
    ageGroup: z.string().min(1, "Age group is required"),
    gender: z.enum(["Male", "Female", "Any"]),
  }),
});

const settingsSchema = z.object({
  videos: z.array(videoSchema),
  signageId: z.string().optional(),
  cameraUsername: z.string().optional(),
  cameraPassword: z.string().optional(),
  serverIp: z.string().min(1, "Server IP is required"),
  serverPort: z.string().min(1, "Server port is required"),
});

type SettingsFormValues = z.infer<typeof settingsSchema>;

// Get unique age groups from audiences
const ageGroups = [...new Set(audiences.map(a => a.ageGroup))];

export default function SettingsForm() {
  const { toast } = useToast();
  const [videos, setVideos] = useState(videoData);

  const form = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      videos: videos,
      signageId: "SIGNAGE-001",
      cameraUsername: "admin",
      cameraPassword: "password",
      serverIp: "192.168.1.100",
      serverPort: "8080",
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "videos",
  });

  function onSubmit(data: SettingsFormValues) {
    // In a real app, you'd post this to your server
    console.log("Form data submitted:", data);
    setVideos(data.videos as any); // Optimistically update state
    toast({
      title: "Settings Saved!",
      description: "Your video and connection settings have been updated.",
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center">
              <Video className="mr-2" /> Manage Video Content
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {fields.map((field, index) => (
              <div key={field.id} className="p-4 border rounded-lg relative">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name={`videos.${index}.productName`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Product Name</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. Quantum Sneakers" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`videos.${index}.videoUrl`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Video URL</FormLabel>
                        <FormControl>
                          <Input placeholder="https://example.com/video.mp4" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="md:col-span-2">
                    <FormField
                      control={form.control}
                      name={`videos.${index}.productDescription`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Product Description</FormLabel>
                          <FormControl>
                            <Input placeholder="A brief description of the product." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                   <FormField
                    control={form.control}
                    name={`videos.${index}.location`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Location</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a location" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {locations.map(loc => (
                              <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`videos.${index}.target.ageGroup`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Target Age Group</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select an age group" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {ageGroups.map(age => (
                              <SelectItem key={age} value={age}>{age}</SelectItem>
                            ))}
                             <SelectItem value="Any">Any</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`videos.${index}.target.gender`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Target Gender</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a gender" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Male">Male</SelectItem>
                            <SelectItem value="Female">Female</SelectItem>
                            <SelectItem value="Any">Any</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2"
                  onClick={() => remove(index)}
                >
                  <Trash className="h-4 w-4" />
                </Button>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                append({
                  productName: "",
                  productDescription: "",
                  videoUrl: "",
                  location: locations[0],
                  target: { ageGroup: "18-24", gender: "Any" },
                })
              }
            >
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Video
            </Button>
          </CardContent>
        </Card>

        <Separator />

        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center">
              <Server className="mr-2" /> Signage Connection Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="signageId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Signage ID</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter unique signage identifier" {...field} />
                  </FormControl>
                  <FormDescription>
                    A unique ID for this specific signage device.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
             <div className="grid grid-cols-2 gap-4">
               <FormField
                control={form.control}
                name="cameraUsername"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Camera Username</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. admin" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="cameraPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Camera Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="Enter camera password" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="serverIp"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Server IP Address</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. 192.168.1.100" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="serverPort"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Server Port</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. 8080" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit">
            <Save className="mr-2 h-4 w-4" />
            Save All Settings
          </Button>
        </div>
      </form>
    </Form>
  );
}
