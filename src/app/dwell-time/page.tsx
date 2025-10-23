"use client";

import * as React from "react";
import jsPDF from "jspdf";
import "jspdf-autotable";
import { generateAnalyticsData } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Download } from "lucide-react";
import DwellTimeChart from "@/components/dwell-time-chart";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function DwellTimePage() {
  const [analyticsData, setAnalyticsData] = React.useState<ReturnType<typeof generateAnalyticsData> | null>(null);

  React.useEffect(() => {
    setAnalyticsData(generateAnalyticsData());
  }, []);

  if (!analyticsData) {
    return <div>Loading...</div>;
  }

  const location = "Mall of Metaphor"; // Example location
  const dwellTimeData = analyticsData[location].dwellTime;

  const downloadPdf = () => {
    const doc = new jsPDF();
    doc.text("Dwell Time Analytics", 14, 16);
    (doc as any).autoTable({
      head: [['Age Group', 'Male (s)', 'Female (s)']],
      body: dwellTimeData.map(d => [d.age, d.Male, d.Female]),
      startY: 20,
    });
    doc.save("dwell-time.pdf");
  };

  return (
    <div className="space-y-6">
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
