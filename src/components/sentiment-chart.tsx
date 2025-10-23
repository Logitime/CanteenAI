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

const PositiveIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor" >
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" fill="none" stroke="#000" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="9" cy="10" r="1" fill="#000" />
        <circle cx="15" cy="10" r="1" fill="#000" />
    </svg>
);

const NeutralIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="10" />
        <line x1="8" y1="14" x2="16" y2="14" stroke="#000" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="9" cy="10" r="1" fill="#000" />
        <circle cx="15" cy="10" r="1" fill="#000" />
    </svg>
);

const NegativeIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 15s1.5-2 4-2 4 2 4 2" fill="none" stroke="#000" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="9" cy="10" r="1" fill="#000" />
        <circle cx="15" cy="10" r="1" fill="#000" />
    </svg>
);


const chartConfig = {
  value: {
    label: "Sentiment %",
  },
  Positive: {
    color: "hsl(var(--chart-2))",
    icon: PositiveIcon,
  },
  Neutral: {
    color: "hsl(var(--chart-5))",
    icon: NeutralIcon,
  },
  Negative: {
    color: "hsl(var(--chart-1))",
    icon: NegativeIcon,
  },
};

const CustomTick = ({ x, y, payload }: any) => {
  const sentiment = payload.value;
  const config = chartConfig[sentiment as keyof typeof chartConfig];
  const Icon = config?.icon;
  const color = config?.color;

  if (Icon) {
    return (
      <g transform={`translate(${x - 28},${y - 12})`}>
        <Icon className="w-6 h-6" style={{ color }} />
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
            width={40}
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
