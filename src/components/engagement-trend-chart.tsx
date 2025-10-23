
"use client";

import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart";
import { format } from 'date-fns';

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
  const customTooltipFormatter = (value: any, name: any, props: any) => {
    return [value, name];
  };

  const customTooltipLabelFormatter = (label: any, payload: any) => {
     if (payload && payload.length > 0 && payload[0].payload.time) {
        // The label is the timestamp
        return format(new Date(label), 'MMM d, h:mm a');
    }
    return label;
  }

  return (
    <ChartContainer config={chartConfig} className="w-full h-full min-h-[200px]">
      <ResponsiveContainer>
        <LineChart data={data} accessibilityLayer>
          <XAxis
            dataKey="time"
            tickLine={false}
            axisLine={false}
            tickMargin={10}
            tickFormatter={(value) => format(new Date(value), 'h:mm a')}
            minTickGap={40}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={10}
            tickFormatter={(value) => `${value}`}
           />
          <ChartTooltip
            cursor={true}
            content={<ChartTooltipContent 
                indicator="dot" 
                formatter={customTooltipFormatter}
                labelFormatter={customTooltipLabelFormatter}
            />}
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
