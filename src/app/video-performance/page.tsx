"use client";

import * as React from "react";
import jsPDF from "jspdf";
import "jspdf-autotable";
import { generateAnalyticsData, locations, videoData } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { VideoIcon, Download, MapPin, Video } from "lucide-react";
import VideoPerformanceChart from "@/components/video-performance-chart";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function VideoPerformancePage() {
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

    const videoPerformanceData = filteredData.videoPerformance;

    const downloadPdf = () => {
        const doc = new jsPDF();
        doc.text(`Video Performance Analytics for ${selectedLocation}`, 14, 16);
        if (selectedProduct !== 'all') {
            const productName = videoData.find(v => v.id === selectedProduct)?.productName;
            doc.text(`Product: ${productName}`, 14, 22);
        }
        (doc as any).autoTable({
        head: [['Video', '18-24', '25-34', '35-54', '55+']],
        body: videoPerformanceData.map(v => [v.name, v['18-24'], v['25-34'], v['35-54'], v['55+']]),
        startY: 30,
        });
        doc.save("video-performance.pdf");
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
                    Video Performance
                </CardTitle>
                <div className="flex items-center gap-2">
                    <VideoIcon className="w-5 h-5 text-muted-foreground" />
                    <Button onClick={downloadPdf} size="sm" variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Download PDF
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Audience count by age group for each video based on current selection.</p>
                <VideoPerformanceChart data={videoPerformanceData} />

                <div className="mt-6">
                    <h3 className="text-md font-semibold mb-2">Data Table</h3>
                    <div className="border rounded-md">
                        <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead>Video</TableHead>
                            <TableHead className="text-right">18-24</TableHead>
                            <TableHead className="text-right">25-34</TableHead>
                            <TableHead className="text-right">35-54</TableHead>
                            <TableHead className="text-right">55+</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {videoPerformanceData.map((v) => (
                            <TableRow key={v.name}>
                                <TableCell className="font-medium">{v.name}</TableCell>
                                <TableCell className="text-right">{v['18-24']}</TableCell>
                                <TableCell className="text-right">{v['25-34']}</TableCell>
                                <TableCell className="text-right">{v['35-54']}</TableCell>
                                <TableCell className="text-right">{v['55+']}</TableCell>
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
