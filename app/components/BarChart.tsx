import React from 'react'
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native'
import { Text } from './Text'
import { colors, spacing, borderRadius } from '../config/theme'

interface BarChartProps {
  data: Array<{
    label: string
    value: number
    value2?: number
    name?: string
  }>
  title: string
  color?: string
  color2?: string
  maxValue?: number
}

export const BarChart: React.FC<BarChartProps> = ({ 
  data, 
  title,
  color = colors.primary,
  color2 = colors.primaryDark,
  maxValue,
}) => {
  const screenWidth = Dimensions.get('window').width - 40
  const chartHeight = 300
  
  const max = maxValue || Math.max(...data.map(d => Math.max(d.value, d.value2 || 0)))
  const barWidth = Math.min(60, screenWidth / (data.length * 2.5))

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={true}>
      <View style={styles.container}>
        <Text variant="h3" style={styles.title}>{title}</Text>
        <View style={[styles.chartContainer, { height: chartHeight }]}>
          {/* Y Axis */}
          <View style={styles.yAxis}>
            {[100, 75, 50, 25, 0].map((percent) => (
              <Text 
                key={percent}
                variant="bodySmall" 
                color={colors.textTertiary}
                style={styles.yLabel}
              >
                {(max * (percent / 100)).toLocaleString('en-US', { maximumFractionDigits: 0 })}
              </Text>
            ))}
          </View>

          {/* Bars */}
          <View style={styles.barsContainer}>
            {data.map((item, index) => {
              const height1 = (item.value / max) * (chartHeight - 60)
              const height2 = item.value2 ? (item.value2 / max) * (chartHeight - 60) : 0

              return (
                <View key={index} style={[styles.barGroup, { width: barWidth * 2 }]}>
                  <View style={styles.barsRow}>
                    <View
                      style={[
                        styles.bar,
                        {
                          height: Math.max(height1, 2),
                          backgroundColor: color,
                          width: barWidth * 0.4,
                        }
                      ]}
                    />
                    {item.value2 !== undefined && (
                      <View
                        style={[
                          styles.bar,
                          {
                            height: Math.max(height2, 2),
                            backgroundColor: color2,
                            width: barWidth * 0.4,
                          }
                        ]}
                      />
                    )}
                  </View>
                  <Text 
                    variant="bodySmall"
                    color={colors.textSecondary}
                    numberOfLines={2}
                    style={styles.barLabel}
                  >
                    {item.label}
                  </Text>
                </View>
              )
            })}
          </View>
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
  },
  title: {
    marginBottom: spacing.lg,
    color: colors.primary,
  },
  chartContainer: {
    flexDirection: 'row',
    borderBottomWidth: 2,
    borderLeftWidth: 2,
    borderColor: colors.border,
    position: 'relative',
  },
  yAxis: {
    width: 60,
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
  },
  yLabel: {
    textAlign: 'right',
    fontSize: 10,
  },
  barsContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.sm,
    paddingBottom: spacing.sm,
  },
  barGroup: {
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  barsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.xs,
  },
  bar: {
    borderRadius: borderRadius.sm,
  },
  barLabel: {
    marginTop: spacing.xs,
    maxWidth: 70,
    textAlign: 'center',
    fontSize: 9,
  },
})
