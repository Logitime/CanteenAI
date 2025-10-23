"use client";

import * as React from "react";
import jsPDF from "jspdf";
import "jspdf-autotable";
import { generateAnalyticsData } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Smile, Download } from "lucide-react";
import SentimentChart from "@/components/sentiment-chart";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function SentimentPage() {
  const [analyticsData, setAnalyticsData] = React.useState<ReturnType<typeof generateAnalyticsData> | null>(null);

  React.useEffect(() => {
    setAnalyticsData(generateAnalyticsData());
  }, []);

  if (!analyticsData) {
    return <div>Loading...</div>;
  }

  const location = "Mall of Metaphor"; // Example location
  const sentimentData = analyticsData[location].sentiment;

  const downloadPdf = () => {
    const doc = new jsPDF();
    doc.text("Audience Sentiment Analytics", 14, 16);
    (doc as any).autoTable({
      head: [['Sentiment', 'Value (%)']],
      body: sentimentData.map(s => [s.name, s.value]),
      startY: 20,
    });
    doc.save("sentiment.pdf");
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-headline">
                Audience Sentiment
            </CardTitle>
            <div className="flex items-center gap-2">
                <Smile className="w-5 h-5 text-muted-foreground" />
                <Button onClick={downloadPdf} size="sm" variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Download PDF
                </Button>
            </div>
        </CardHeader>
        <CardContent>
            <p className="text-sm text-muted-foreground mb-4">Sentiment distribution for the current location.</p>
            <SentimentChart data={sentimentData} />

             <div className="mt-6">
                <h3 className="text-md font-semibold mb-2">Data Table</h3>
                <div className="border rounded-md">
                    <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Sentiment</TableHead>
                        <TableHead className="text-right">Value (%)</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {sentimentData.map((s) => (
                        <TableRow key={s.name}>
                            <TableCell className="font-medium">{s.name}</TableCell>
                            <TableCell className="text-right">{s.value}</TableCell>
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
