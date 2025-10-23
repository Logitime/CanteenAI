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
import { Smile, Meh, Frown } from "lucide-react";

interface SentimentChartProps {
  data: any[];
}

const chartConfig = {
  value: {
    label: "Sentiment %",
  },
  Positive: {
    color: "hsl(var(--chart-2))",
    icon: Smile,
  },
  Neutral: {
    color: "hsl(var(--chart-5))",
    icon: Meh,
  },
  Negative: {
    color: "hsl(var(--chart-1))",
    icon: Frown,
  },
};

const CustomTick = ({ y, payload }: any) => {
  const sentiment = payload.value;
  const config = chartConfig[sentiment as keyof typeof chartConfig];
  const Icon = config?.icon;
  const color = config?.color;

  if (Icon) {
    return (
      <g transform={`translate(-30,${y - 10})`}>
        <Icon className="w-5 h-5" style={{ fill: color, color }} />
      </g>
    );
  }
  return null;
};


export default function SentimentChart({ data }: SentimentChartProps) {
  return (
    <ChartContainer config={chartConfig} className="w-full h-56">
      <ResponsiveContainer>
        <BarChart data={data} accessibilityLayer layout="vertical" margin={{ left: 30 }}>
          <CartesianGrid horizontal={false} />
          <YAxis
            dataKey="name"
            type="category"
            tickLine={false}
            axisLine={false}
            tick={<CustomTick />}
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
