import React from "react";
import { View, StyleSheet } from "react-native";
import Svg, { G, Path, Text as SvgText } from "react-native-svg";

import { ChartColors } from "@/constants/theme";

interface PieChartProps {
  data: { label: string; value: number; color?: string }[];
  size?: number;
  showPercentages?: boolean;
}

function polarToCartesian(
  centerX: number,
  centerY: number,
  radius: number,
  angleInDegrees: number
) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}

function createArcPath(
  x: number,
  y: number,
  radius: number,
  startAngle: number,
  endAngle: number
) {
  const start = polarToCartesian(x, y, radius, endAngle);
  const end = polarToCartesian(x, y, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

  return [
    "M",
    x,
    y,
    "L",
    start.x,
    start.y,
    "A",
    radius,
    radius,
    0,
    largeArcFlag,
    0,
    end.x,
    end.y,
    "Z",
  ].join(" ");
}

export function PieChart({
  data,
  size = 200,
  showPercentages = true,
}: PieChartProps) {
  const center = size / 2;
  const radius = size / 2 - 10;
  const total = data.reduce((sum, item) => sum + item.value, 0);

  let cumulativeAngle = 0;

  const slices = data.map((item, index) => {
    const percent = total > 0 ? item.value / total : 0;
    const angle = percent * 360;
    const startAngle = cumulativeAngle;
    const endAngle = cumulativeAngle + angle;
    cumulativeAngle = endAngle;

    const midAngle = startAngle + angle / 2;
    const labelRadius = radius * 0.65;
    const labelPos = polarToCartesian(center, center, labelRadius, midAngle);

    return {
      ...item,
      percent,
      path: createArcPath(center, center, radius, startAngle, endAngle),
      color: item.color || ChartColors[index % ChartColors.length],
      labelX: labelPos.x,
      labelY: labelPos.y,
    };
  });

  return (
    <View style={styles.container}>
      <Svg width={size} height={size}>
        <G>
          {slices.map((slice, index) => (
            <G key={index}>
              <Path d={slice.path} fill={slice.color} />
              {showPercentages && slice.percent > 0.05 && (
                <SvgText
                  x={slice.labelX}
                  y={slice.labelY}
                  fill="#FFFFFF"
                  fontSize={12}
                  fontWeight="600"
                  textAnchor="middle"
                  alignmentBaseline="middle"
                >
                  {(slice.percent * 100).toFixed(1)}%
                </SvgText>
              )}
            </G>
          ))}
        </G>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
});
