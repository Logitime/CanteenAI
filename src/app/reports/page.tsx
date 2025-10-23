
"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { addDays, format, differenceInDays } from "date-fns";
import { Calendar as CalendarIcon, Download, Users } from "lucide-react";
import { DateRange } from "react-day-picker";
import jsPDF from "jspdf";
import "jspdf-autotable";

import { cn } from "@/lib/utils";
import { videoData, generateAnalyticsData } from "@/lib/data";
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import DwellTimeChart from "@/components/dwell-time-chart";
import DemographicsChart from "@/components/demographics-chart";
import SentimentChart from "@/components/sentiment-chart";
import EngagementTrendChart from "@/components/engagement-trend-chart";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const reportSchema = z.object({
  productId: z.string().min(1, "Please select a product."),
  dateRange: z.object({
    from: z.date(),
    to: z.date(),
  }),
});

type ReportFormValues = z.infer<typeof reportSchema>;
type AnalyticsData = ReturnType<typeof generateAnalyticsData>[keyof ReturnType<typeof generateAnalyticsData>];


export default function ReportsPage() {
  const [reportData, setReportData] = React.useState<AnalyticsData | null>(null);
  const [productName, setProductName] = React.useState<string>("");
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>({
    from: addDays(new Date(), -7),
    to: new Date(),
  });

  const form = useForm<ReportFormValues>({
    resolver: zodResolver(reportSchema),
    defaultValues: {
      productId: "",
      dateRange: {
        from: addDays(new Date(), -7),
        to: new Date(),
      },
    },
  });

  function onSubmit(data: ReportFormValues) {
    const product = videoData.find(v => v.id === data.productId);
    setProductName(product?.productName || "");
    setDateRange(data.dateRange);
    const days = differenceInDays(data.dateRange.to, data.dateRange.from) + 1;
    // In a real app, you'd fetch this data from your backend based on the product and date range
    // For this prototype, we'll just generate a new set of random data.
    setReportData(generateAnalyticsData(days)["Mall of Metaphor"]);
  }

  const totalAudience = reportData?.audienceBreakdown.reduce((acc, curr) => acc + curr.count, 0) || 0;
  const totalDemographics = reportData?.demographics.reduce((acc, curr) => acc + curr.count, 0) || 0;

  const downloadPdf = () => {
    if (!reportData || !dateRange?.from || !dateRange?.to) return;
    const doc = new jsPDF();
    const pageHeight = doc.internal.pageSize.height;
    let y = 15;

    doc.setFontSize(18);
    doc.setFont(undefined, 'bold');
    doc.text(`Report for: ${productName}`, 14, y);
    y += 8;

    doc.setFontSize(11);
    doc.setFont(undefined, 'normal');
    doc.text(`Date Range: ${format(dateRange.from, "LLL dd, y")} - ${format(dateRange.to, "LLL dd, y")}`, 14, y);
    y += 10;
    
    // Audience Details Table
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text("Audience Details", 14, y);
    y += 6;
    (doc as any).autoTable({
      startY: y,
      head: [['Age Group', 'Gender', 'Viewer Count']],
      body: reportData.audienceBreakdown.map(row => [row.ageGroup, row.gender, row.count]),
      foot: [['Total Viewers', '', totalAudience]],
      showFoot: 'lastPage',
      theme: 'grid',
      headStyles: { fillColor: [41, 128, 185] },
    });
    y = (doc as any).lastAutoTable.finalY + 15;


    // Dwell Time Table
    if (y > pageHeight - 40) { y = 15; doc.addPage(); }
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text("Dwell Time by Demographic (s)", 14, y);
    y += 6;
    (doc as any).autoTable({
        startY: y,
        head: [['Age Group', 'Male (s)', 'Female (s)']],
        body: reportData.dwellTime.map(d => [d.age, d.Male, d.Female]),
        theme: 'grid',
        headStyles: { fillColor: [41, 128, 185] },
    });
    y = (doc as any).lastAutoTable.finalY + 15;

    // Audience Demographics Table
    if (y > pageHeight - 40) { y = 15; doc.addPage(); }
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text("Audience Demographics", 14, y);
    y += 6;
    (doc as any).autoTable({
        startY: y,
        head: [['Gender', 'Count', 'Percentage']],
        body: reportData.demographics.map(d => [d.gender, d.count, `${((d.count / totalDemographics) * 100).toFixed(2)}%`]),
        theme: 'grid',
        headStyles: { fillColor: [41, 128, 185] },
    });
    y = (doc as any).lastAutoTable.finalY + 15;

    // Audience Sentiment Table
    if (y > pageHeight - 40) { y = 15; doc.addPage(); }
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text("Audience Sentiment", 14, y);
    y += 6;
    (doc as any).autoTable({
        startY: y,
        head: [['Sentiment', 'Value (%)']],
        body: reportData.sentiment.map(s => [s.name, s.value]),
        theme: 'grid',
        headStyles: { fillColor: [41, 128, 185] },
    });

    doc.save(`report-${productName.toLowerCase().replace(/ /g, '_')}.pdf`);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Custom Report Generator</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col md:flex-row items-end gap-4">
              <FormField
                control={form.control}
                name="productId"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>Product</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a product to analyze" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {videoData.map((video) => (
                          <SelectItem key={video.id} value={video.id}>
                            {video.productName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="dateRange"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                     <FormLabel>Date range</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          id="date"
                          variant={"outline"}
                          className={cn(
                            "w-[300px] justify-start text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {field.value?.from ? (
                            field.value.to ? (
                              <>
                                {format(field.value.from, "LLL dd, y")} -{" "}
                                {format(field.value.to, "LLL dd, y")}
                              </>
                            ) : (
                              format(field.value.from, "LLL dd, y")
                            )
                          ) : (
                            <span>Pick a date</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          initialFocus
                          mode="range"
                          defaultMonth={field.value?.from}
                          selected={{from: field.value.from, to: field.value.to}}
                          onSelect={(range) => field.onChange(range || { from: new Date(), to: new Date() })}
                          numberOfMonths={2}
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit">Generate Report</Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {reportData && (
        <div className="space-y-6 pt-6">
            <div className="flex items-center justify-between">
                 <h2 className="text-2xl font-bold font-headline text-primary">Report for: {productName}</h2>
                 <Button onClick={downloadPdf} variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Download Report
                 </Button>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center"><Users className="mr-2"/>Audience Details</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="border rounded-md">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Age Group</TableHead>
                                    <TableHead>Gender</TableHead>
                                    <TableHead className="text-right">Viewer Count</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {reportData.audienceBreakdown.map((row, i) => (
                                    <TableRow key={i}>
                                        <TableCell>{row.ageGroup}</TableCell>
                                        <TableCell>{row.gender}</TableCell>
                                        <TableCell className="text-right">{row.count}</TableCell>
                                    </TableRow>
                                ))}
                                <TableRow className="font-bold bg-muted/50">
                                    <TableCell colSpan={2}>Total Viewers</TableCell>
                                    <TableCell className="text-right">{totalAudience}</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Engagement Trend</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <EngagementTrendChart data={reportData.engagementTrend} />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Dwell Time by Demographic</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <DwellTimeChart data={reportData.dwellTime} />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Audience Demographics</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <DemographicsChart data={reportData.demographics} />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Audience Sentiment</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <SentimentChart data={reportData.sentiment} />
                    </CardContent>
                </Card>
               
            </div>
        </div>
      )}
    </div>
  );
}

    