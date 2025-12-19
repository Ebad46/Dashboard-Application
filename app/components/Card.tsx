import React from 'react'
import { View, StyleSheet } from 'react-native'
import { colors, spacing, borderRadius, shadow } from '../config/theme'

interface CardProps {
  children: React.ReactNode
  style?: any
  padding?: number
  variant?: 'default' | 'primary' | 'secondary' | 'error'
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  style, 
  padding = spacing.lg,
  variant = 'default'
}) => {
  const variantStyles = {
    default: {
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    primary: {
      borderColor: colors.primary,
      backgroundColor: colors.surface,
    },
    secondary: {
      borderColor: colors.secondary,
      backgroundColor: colors.surface,
    },
    error: {
      borderColor: colors.accent,
      backgroundColor: colors.surface,
    },
  }

  return (
    <View 
      style={[
        styles.card,
        {
          padding,
          borderColor: variantStyles[variant].borderColor,
          backgroundColor: variantStyles[variant].backgroundColor,
        },
        style,
      ]}
    >
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    marginBottom: spacing.lg,
    ...shadow.md,
  },
})
