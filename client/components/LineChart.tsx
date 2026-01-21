import React from "react";
import { View, StyleSheet } from "react-native";
import Svg, { G, Path, Circle, Line, Text as SvgText } from "react-native-svg";

import { useTheme } from "@/hooks/useTheme";

interface DataPoint {
  label: string;
  value: number;
}

interface LineChartProps {
  data: DataPoint[];
  data2?: DataPoint[];
  width?: number;
  height?: number;
  color?: string;
  color2?: string;
  showDots?: boolean;
  showLabels?: boolean;
  showGrid?: boolean;
  filled?: boolean;
}

export function LineChart({
  data,
  data2,
  width = 300,
  height = 200,
  color = "#66BB6A",
  color2 = "#E53935",
  showDots = true,
  showLabels = true,
  showGrid = true,
  filled = true,
}: LineChartProps) {
  const { theme } = useTheme();

  const padding = { top: 20, right: 20, bottom: 40, left: 50 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const allValues = [...data.map((d) => d.value), ...(data2?.map((d) => d.value) || [])];
  const maxValue = Math.max(...allValues, 1);
  const minValue = Math.min(...allValues, 0);
  const valueRange = maxValue - minValue || 1;

  const getX = (index: number) =>
    padding.left + (index / (data.length - 1 || 1)) * chartWidth;

  const getY = (value: number) =>
    padding.top + chartHeight - ((value - minValue) / valueRange) * chartHeight;

  const createPath = (points: DataPoint[]) => {
    if (points.length === 0) return "";
    return points
      .map((point, index) => {
        const x = getX(index);
        const y = getY(point.value);
        return `${index === 0 ? "M" : "L"} ${x} ${y}`;
      })
      .join(" ");
  };

  const createFilledPath = (points: DataPoint[]) => {
    if (points.length === 0) return "";
    const linePath = createPath(points);
    const lastX = getX(points.length - 1);
    const firstX = getX(0);
    const bottomY = padding.top + chartHeight;
    return `${linePath} L ${lastX} ${bottomY} L ${firstX} ${bottomY} Z`;
  };

  const gridLines = 5;
  const gridValues = Array.from({ length: gridLines }, (_, i) =>
    minValue + (valueRange / (gridLines - 1)) * i
  );

  return (
    <View style={styles.container}>
      <Svg width={width} height={height}>
        {showGrid && (
          <G>
            {gridValues.map((value, index) => {
              const y = getY(value);
              return (
                <G key={index}>
                  <Line
                    x1={padding.left}
                    y1={y}
                    x2={width - padding.right}
                    y2={y}
                    stroke={theme.backgroundSecondary}
                    strokeWidth={1}
                    strokeDasharray="4,4"
                  />
                  <SvgText
                    x={padding.left - 8}
                    y={y + 4}
                    fontSize={10}
                    fill={theme.textSecondary}
                    textAnchor="end"
                  >
                    ${Math.round(value)}
                  </SvgText>
                </G>
              );
            })}
          </G>
        )}

        {filled && (
          <>
            <Path
              d={createFilledPath(data)}
              fill={color}
              fillOpacity={0.2}
            />
            {data2 && (
              <Path
                d={createFilledPath(data2)}
                fill={color2}
                fillOpacity={0.2}
              />
            )}
          </>
        )}

        <Path d={createPath(data)} stroke={color} strokeWidth={2} fill="none" />
        {data2 && (
          <Path d={createPath(data2)} stroke={color2} strokeWidth={2} fill="none" />
        )}

        {showDots && (
          <>
            {data.map((point, index) => (
              <Circle
                key={`dot1-${index}`}
                cx={getX(index)}
                cy={getY(point.value)}
                r={4}
                fill={color}
                stroke="#FFFFFF"
                strokeWidth={2}
              />
            ))}
            {data2?.map((point, index) => (
              <Circle
                key={`dot2-${index}`}
                cx={getX(index)}
                cy={getY(point.value)}
                r={4}
                fill={color2}
                stroke="#FFFFFF"
                strokeWidth={2}
              />
            ))}
          </>
        )}

        {showLabels && (
          <G>
            {data.map((point, index) => (
              <SvgText
                key={index}
                x={getX(index)}
                y={height - 10}
                fontSize={10}
                fill={theme.textSecondary}
                textAnchor="middle"
              >
                {point.label}
              </SvgText>
            ))}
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
