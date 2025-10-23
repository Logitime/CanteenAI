"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart";

interface VideoPerformanceChartProps {
  data: any[];
}

const chartConfig = {
  "18-24": {
    label: "18-24",
    color: "hsl(var(--chart-1))",
  },
  "25-34": {
    label: "25-34",
    color: "hsl(var(--chart-2))",
  },
  "35-54": {
    label: "35-54",
    color: "hsl(var(--chart-3))",
  },
  "55+": {
    label: "55+",
    color: "hsl(var(--chart-4))",
  },
};

export default function VideoPerformanceChart({ data }: VideoPerformanceChartProps) {
  return (
    <ChartContainer config={chartConfig} className="min-h-[250px] w-full">
      <ResponsiveContainer>
        <BarChart data={data} accessibilityLayer>
          <XAxis
            dataKey="name"
            tickLine={false}
            axisLine={false}
            tickMargin={10}
            tickFormatter={(value) => value}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={10}
           />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent indicator="dot" />}
          />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="18-24" stackId="a" fill={chartConfig["18-24"].color} radius={[4, 4, 0, 0]} />
          <Bar dataKey="25-34" stackId="a" fill={chartConfig["25-34"].color} />
          <Bar dataKey="35-54" stackId="a" fill={chartConfig["35-54"].color} />
          <Bar dataKey="55+" stackId="a" fill={chartConfig["55+"].color} radius={[0, 0, 4, 4]}/>
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
