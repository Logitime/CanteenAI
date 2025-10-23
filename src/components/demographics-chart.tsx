"use client"

import * as React from "react"
import { Label, Pie, PieChart, Sector } from "recharts"
import type { PieSectorDataItem } from "recharts/types/polar/Pie"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

interface DemographicsChartProps {
    data: any[];
}

const chartConfig = {
    male: {
      label: "Male",
      color: "hsl(var(--chart-2))",
    },
    female: {
      label: "Female",
      color: "hsl(var(--chart-1))",
    },
}

export default function DemographicsChart({ data }: DemographicsChartProps) {
  const id = "gender-distribution"
  const totalVisitors = React.useMemo(() => {
    return data.reduce((acc, curr) => acc + curr.count, 0)
  }, [data])

  return (
    <div className="w-full aspect-square">
        <ChartContainer
        id={id}
        config={chartConfig}
        className="mx-auto aspect-square w-full"
        >
        <PieChart>
            <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel />}
            />
            <Pie
            data={data}
            dataKey="count"
            nameKey="gender"
            innerRadius={60}
            strokeWidth={5}
            activeIndex={0}
            activeShape={(props) => <ActiveSector {...props} />}
            >
            <Label
                content={({ viewBox }) => {
                if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                    <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                    >
                        <tspan
                        x={viewBox.cx}
                        y={viewBox.cy}
                        className="fill-foreground text-3xl font-bold font-headline"
                        >
                        {totalVisitors.toLocaleString()}
                        </tspan>
                        <tspan
                        x={viewBox.cx}
                        y={(viewBox.cy || 0) + 24}
                        className="fill-muted-foreground"
                        >
                        Visitors
                        </tspan>
                    </text>
                    )
                }
                }}
            />
            </Pie>
        </PieChart>
        </ChartContainer>
    </div>
  )
}

interface ActiveSectorProps extends PieSectorDataItem {
  className?: string
}

const ActiveSector = ({
  cx,
  cy,
  innerRadius,
  outerRadius,
  startAngle,
  endAngle,
  fill,
  payload,
  percent,
  value,
  className,
}: ActiveSectorProps) => {
  if (!cx || !cy || !innerRadius || !outerRadius) return null
  return (
    <g className={className}>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 4}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        className="stroke-background"
      />
      <g
        transform={`translate(${
          cx + (outerRadius + 20) * Math.cos(((startAngle + endAngle) / 2) * (Math.PI / 180))
        }, ${
          cy + (outerRadius + 20) * Math.sin(((startAngle + endAngle) / 2) * (Math.PI / 180))
        })`}
      >
        <text
          dominantBaseline="hanging"
          textAnchor="middle"
          className="fill-foreground text-sm font-medium"
        >
          {payload.gender}
        </text>
        <text
          y="18"
          dominantBaseline="hanging"
          textAnchor="middle"
          className="fill-foreground font-bold text-lg"
        >
          {value}
        </text>
        <text
          y="40"
          dominantBaseline="hanging"
          textAnchor="middle"
          className="fill-muted-foreground text-xs"
        >
          ({(percent * 100).toFixed(0)}%)
        </text>
      </g>
    </g>
  )
}
