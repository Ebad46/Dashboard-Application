import React from 'react'
import { View, StyleSheet } from 'react-native'
import { Text } from './Text'
import { colors, spacing, borderRadius } from '../config/theme'

interface MetricCardProps {
  title: string
  value: string | number
  subtext?: string
  icon?: string
  trend?: {
    value: number
    isPositive: boolean
  }
  variant?: 'default' | 'primary' | 'success' | 'error'
}

export const MetricCard: React.FC<MetricCardProps> = ({ 
  title, 
  value, 
  subtext,
  icon,
  trend,
  variant = 'default',
}) => {
  const variantStyles = {
    default: {
      borderColor: colors.border,
      backgroundColor: colors.surface,
      accentColor: colors.textSecondary,
    },
    primary: {
      borderColor: colors.primary,
      backgroundColor: 'rgba(0, 212, 255, 0.05)',
      accentColor: colors.primary,
    },
    success: {
      borderColor: colors.secondary,
      backgroundColor: 'rgba(76, 175, 80, 0.05)',
      accentColor: colors.secondary,
    },
    error: {
      borderColor: colors.accent,
      backgroundColor: 'rgba(255, 107, 107, 0.05)',
      accentColor: colors.accent,
    },
  }

  const style = variantStyles[variant]

  return (
    <View style={[styles.card, { borderColor: style.borderColor, backgroundColor: style.backgroundColor }]}>
      <View style={styles.header}>
        {icon && <Text style={styles.icon}>{icon}</Text>}
        <Text variant="label" color={colors.textTertiary} style={styles.title}>
          {title}
        </Text>
      </View>

      <Text 
        variant="h2" 
        color={style.accentColor}
        style={styles.value}
      >
        {value}
      </Text>

      {trend && (
        <View style={[styles.trend, { backgroundColor: trend.isPositive ? 'rgba(76, 175, 80, 0.1)' : 'rgba(255, 107, 107, 0.1)' }]}>
          <Text 
            color={trend.isPositive ? colors.success : colors.error}
            weight="600"
          >
            {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value).toFixed(1)}%
          </Text>
        </View>
      )}

      {subtext && (
        <Text variant="bodySmall" color={colors.textTertiary} style={styles.subtext}>
          {subtext}
        </Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  icon: {
    fontSize: 20,
    marginRight: spacing.sm,
  },
  title: {
    flex: 1,
  },
  value: {
    marginVertical: spacing.md,
  },
  trend: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
    marginTop: spacing.sm,
  },
  subtext: {
    marginTop: spacing.sm,
  },
})
