"use client";

import * as React from "react";
import jsPDF from "jspdf";
import "jspdf-autotable";
import { generateAnalyticsData } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Download } from "lucide-react";
import DemographicsChart from "@/components/demographics-chart";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function DemographicsPage() {
  const [analyticsData, setAnalyticsData] = React.useState<ReturnType<typeof generateAnalyticsData> | null>(null);

  React.useEffect(() => {
    setAnalyticsData(generateAnalyticsData());
  }, []);

  if (!analyticsData) {
    return <div>Loading...</div>;
  }

  const location = "Mall of Metaphor"; // Example location
  const demographicsData = analyticsData[location].demographics;
  const totalVisitors = demographicsData.reduce((acc, curr) => acc + curr.count, 0);

  const downloadPdf = () => {
    const doc = new jsPDF();
    doc.text("Demographics Analytics", 14, 16);
    (doc as any).autoTable({
      head: [['Gender', 'Count', 'Percentage']],
      body: demographicsData.map(d => [d.gender, d.count, `${((d.count / totalVisitors) * 100).toFixed(2)}%`]),
      startY: 20,
    });
    doc.save("demographics.pdf");
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-lg font-headline">
            Demographics Analytics
          </CardTitle>
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-muted-foreground" />
            <Button onClick={downloadPdf} size="sm" variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="flex items-center text-md font-semibold mb-2">
              <Users className="mr-2 h-4 w-4" /> Gender Distribution
            </h3>
            <DemographicsChart data={demographicsData} />
          </div>
          <div>
            <h3 className="text-md font-semibold mb-2">Data Table</h3>
            <div className="border rounded-md">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Gender</TableHead>
                    <TableHead className="text-right">Count</TableHead>
                    <TableHead className="text-right">Percentage</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {demographicsData.map((d) => (
                    <TableRow key={d.gender}>
                        <TableCell className="font-medium">{d.gender}</TableCell>
                        <TableCell className="text-right">{d.count}</TableCell>
                        <TableCell className="text-right">{((d.count / totalVisitors) * 100).toFixed(2)}%</TableCell>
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
