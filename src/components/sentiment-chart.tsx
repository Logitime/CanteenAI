"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart";

interface SentimentChartProps {
  data: any[];
}

const chartConfig = {
  value: {
    label: "Sentiment %",
  },
  Positive: {
    color: "hsl(var(--chart-2))",
  },
  Neutral: {
    color: "hsl(var(--chart-5))",
  },
  Negative: {
    color: "hsl(var(--chart-1))",
  },
};

export default function SentimentChart({ data }: SentimentChartProps) {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <ResponsiveContainer>
        <BarChart data={data} accessibilityLayer layout="vertical">
          <CartesianGrid horizontal={false} />
          <YAxis
            dataKey="name"
            type="category"
            tickLine={false}
            axisLine={false}
            tickMargin={10}
          />
          <XAxis dataKey="value" type="number" hide />
          <Tooltip
            cursor={{ fill: "hsl(var(--background))" }}
            content={<ChartTooltipContent indicator="dot" />}
          />
          <Bar dataKey="value" radius={5}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
