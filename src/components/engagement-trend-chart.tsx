"use client";

import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart";

interface EngagementTrendChartProps {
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

export default function EngagementTrendChart({ data }: EngagementTrendChartProps) {
  return (
    <ChartContainer config={chartConfig} className="min-h-[250px] w-full">
      <ResponsiveContainer>
        <LineChart data={data} accessibilityLayer>
          <XAxis
            dataKey="time"
            tickLine={false}
            axisLine={false}
            tickMargin={10}
            tickFormatter={(value) => value}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={10}
            tickFormatter={(value) => `${value}`}
           />
          <ChartTooltip
            cursor={true}
            content={<ChartTooltipContent indicator="dot" />}
          />
          <ChartLegend content={<ChartLegendContent />} />
          <Line dataKey="18-24" type="monotone" stroke={chartConfig["18-24"].color} strokeWidth={2} dot={false} />
          <Line dataKey="25-34" type="monotone" stroke={chartConfig["25-34"].color} strokeWidth={2} dot={false} />
          <Line dataKey="35-54" type="monotone" stroke={chartConfig["35-54"].color} strokeWidth={2} dot={false} />
          <Line dataKey="55+" type="monotone" stroke={chartConfig["55+"].color} strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
