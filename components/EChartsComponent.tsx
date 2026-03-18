"use client";

import { useEffect, useRef } from "react";
import * as echarts from "echarts";
import type { EChartsOption } from "echarts";

export default function EChartsComponent() {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const chart = echarts.init(chartRef.current);

    const option: EChartsOption = {
      tooltip: {
        trigger: "item",
        formatter: "{a} <br/>{b}: {c} ({d}%)",
      },
      legend: {
        orient: "vertical" as const,
        right: 10,
        top: "center",
        textStyle: {
          color: "#9ca3af",
        },
      },
      series: [
        {
          name: "Technology Usage",
          type: "pie",
          radius: ["40%", "70%"],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 10,
            borderColor: "#1e293b",
            borderWidth: 2,
          },
          label: {
            show: false,
            position: "center",
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 18,
              fontWeight: "bold",
            },
          },
          labelLine: {
            show: false,
          },
          data: [
            { value: 35, name: "TypeScript", itemStyle: { color: "#3178c6" } },
            { value: 25, name: "Python", itemStyle: { color: "#3776ab" } },
            { value: 20, name: "Go", itemStyle: { color: "#00add8" } },
            { value: 15, name: "Rust", itemStyle: { color: "#dea584" } },
            { value: 5, name: "Other", itemStyle: { color: "#6b7280" } },
          ],
        },
      ],
      backgroundColor: "transparent",
    };

    chart.setOption(option as any);

    const handleResize = () => chart.resize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      chart.dispose();
    };
  }, []);

  return <div ref={chartRef} style={{ width: "100%", height: "100%" }} />;
}