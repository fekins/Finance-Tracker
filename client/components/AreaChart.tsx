import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import Svg, { G, Path, Circle, Line, Text as SvgText, Defs, LinearGradient, Stop } from "react-native-svg";

import { useTheme } from "@/hooks/useTheme";

interface DataPoint {
  label: string;
  value: number;
}

interface AreaChartProps {
  data: DataPoint[];
  width?: number;
  height?: number;
  color?: string;
  showDots?: boolean;
  showLabels?: boolean;
}

export function AreaChart({
  data,
  width = Dimensions.get("window").width - 64,
  height = 120,
  color = "#7C6BF0",
  showDots = true,
  showLabels = true,
}: AreaChartProps) {
  const { theme } = useTheme();

  const padding = { top: 20, right: 10, bottom: 30, left: 10 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const values = data.map((d) => d.value);
  const maxValue = Math.max(...values, 1);
  const minValue = Math.min(...values, 0);
  const valueRange = maxValue - minValue || 1;

  const getX = (index: number) =>
    padding.left + (index / (data.length - 1 || 1)) * chartWidth;

  const getY = (value: number) =>
    padding.top + chartHeight - ((value - minValue) / valueRange) * chartHeight;

  const createPath = () => {
    if (data.length === 0) return "";
    return data
      .map((point, index) => {
        const x = getX(index);
        const y = getY(point.value);
        return `${index === 0 ? "M" : "L"} ${x} ${y}`;
      })
      .join(" ");
  };

  const createFilledPath = () => {
    if (data.length === 0) return "";
    const linePath = createPath();
    const lastX = getX(data.length - 1);
    const firstX = getX(0);
    const bottomY = padding.top + chartHeight;
    return `${linePath} L ${lastX} ${bottomY} L ${firstX} ${bottomY} Z`;
  };

  return (
    <View style={styles.container}>
      <Svg width={width} height={height}>
        <Defs>
          <LinearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor={color} stopOpacity={0.4} />
            <Stop offset="100%" stopColor={color} stopOpacity={0.05} />
          </LinearGradient>
        </Defs>

        <Path d={createFilledPath()} fill="url(#areaGradient)" />
        <Path d={createPath()} stroke={color} strokeWidth={2} fill="none" />

        {showDots && data.map((point, index) => (
          <Circle
            key={`dot-${index}`}
            cx={getX(index)}
            cy={getY(point.value)}
            r={3}
            fill="#FFFFFF"
            stroke={color}
            strokeWidth={2}
          />
        ))}

        {showLabels && (
          <G>
            {data.map((point, index) => {
              if (index % Math.ceil(data.length / 6) !== 0 && index !== data.length - 1) return null;
              return (
                <SvgText
                  key={index}
                  x={getX(index)}
                  y={height - 8}
                  fontSize={10}
                  fill={theme.textSecondary}
                  textAnchor="middle"
                >
                  {point.label}
                </SvgText>
              );
            })}
          </G>
        )}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
});
