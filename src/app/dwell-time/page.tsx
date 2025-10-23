"use client";

import * as React from "react";
import jsPDF from "jspdf";
import "jspdf-autotable";
import { generateAnalyticsData, locations, videoData } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Download, MapPin, Video } from "lucide-react";
import DwellTimeChart from "@/components/dwell-time-chart";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function DwellTimePage() {
  const [analyticsData, setAnalyticsData] = React.useState<ReturnType<typeof generateAnalyticsData> | null>(null);
  const [filteredData, setFilteredData] = React.useState<ReturnType<typeof generateAnalyticsData>[keyof ReturnType<typeof generateAnalyticsData>] | null>(null);
  const [selectedLocation, setSelectedLocation] = React.useState(locations[0]);
  const [selectedProduct, setSelectedProduct] = React.useState("all");

  React.useEffect(() => {
    const data = generateAnalyticsData();
    setAnalyticsData(data);
    setFilteredData(data[selectedLocation as keyof typeof data]);
  }, []);
  
  React.useEffect(() => {
    if (analyticsData) {
      // In a real app, you might re-fetch or re-filter data based on product
      // For this prototype, we'll just regenerate it to simulate a change
      const data = generateAnalyticsData();
      setFilteredData(data[selectedLocation as keyof typeof data]);
    }
  }, [selectedLocation, selectedProduct, analyticsData]);


  if (!filteredData) {
    return <div>Loading...</div>;
  }

  const dwellTimeData = filteredData.dwellTime;

  const downloadPdf = () => {
    const doc = new jsPDF();
    doc.text(`Dwell Time Analytics for ${selectedLocation}`, 14, 16);
    if (selectedProduct !== 'all') {
      const productName = videoData.find(v => v.id === selectedProduct)?.productName;
      doc.text(`Product: ${productName}`, 14, 22);
    }
    (doc as any).autoTable({
      head: [['Age Group', 'Male (s)', 'Female (s)']],
      body: dwellTimeData.map(d => [d.age, d.Male, d.Female]),
      startY: 30,
    });
    doc.save("dwell-time.pdf");
  };

  return (
    <div className="space-y-6">
       <Card>
        <CardHeader>
          <CardTitle className="font-headline">Filters</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col md:flex-row items-end gap-4">
            <div className="w-full md:w-64">
                <label className="text-sm font-medium">Location</label>
                <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger className="font-semibold mt-1">
                    <MapPin className="mr-2" />
                    <SelectValue placeholder="Select Location" />
                </SelectTrigger>
                <SelectContent>
                    {locations.map((loc) => (
                    <SelectItem key={loc} value={loc}>
                        {loc}
                    </SelectItem>
                    ))}
                </SelectContent>
                </Select>
            </div>
            <div className="w-full md:w-64">
                <label className="text-sm font-medium">Product</label>
                <Select value={selectedProduct} onValueChange={setSelectedProduct}>
                <SelectTrigger className="font-semibold mt-1">
                    <Video className="mr-2" />
                    <SelectValue placeholder="Select Product" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Products</SelectItem>
                    {videoData.map((video) => (
                    <SelectItem key={video.id} value={video.id}>
                        {video.productName}
                    </SelectItem>
                    ))}
                </SelectContent>
                </Select>
            </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-lg font-headline">
            Dwell Time Analytics
          </CardTitle>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-muted-foreground" />
            <Button onClick={downloadPdf} size="sm" variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="flex items-center text-md font-semibold mb-2">
              <Clock className="mr-2 h-4 w-4" /> Dwell Time by Demographic
            </h3>
            <p className="text-sm text-muted-foreground mb-4">Average time spent viewing (in seconds).</p>
            <DwellTimeChart data={dwellTimeData} />
          </div>
          <div>
            <h3 className="text-md font-semibold mb-2">Data Table</h3>
            <div className="border rounded-md">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Age Group</TableHead>
                    <TableHead className="text-right">Male (s)</TableHead>
                    <TableHead className="text-right">Female (s)</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {dwellTimeData.map((d) => (
                    <TableRow key={d.age}>
                        <TableCell className="font-medium">{d.age}</TableCell>
                        <TableCell className="text-right">{d.Male}</TableCell>
                        <TableCell className="text-right">{d.Female}</TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
