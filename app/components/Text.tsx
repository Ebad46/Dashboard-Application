import React from 'react'
import { Text as RNText, StyleSheet, TextStyle } from 'react-native'
import { colors, sizes } from '../config/theme'

type TextVariant = 'h1' | 'h2' | 'h3' | 'body' | 'bodySmall' | 'label'

interface TextProps {
  variant?: TextVariant
  color?: string
  weight?: 'normal' | 'bold' | '600'
  children: React.ReactNode
  style?: TextStyle
  numberOfLines?: number
}

export const Text: React.FC<TextProps> = ({ 
  variant = 'body',
  color = colors.text,
  weight = 'normal',
  children,
  style,
  numberOfLines,
}) => {
  const variantStyles = {
    h1: {
      fontSize: sizes.xxxl,
      fontWeight: '700' as const,
      lineHeight: 40,
    },
    h2: {
      fontSize: sizes.xxl,
      fontWeight: '700' as const,
      lineHeight: 32,
    },
    h3: {
      fontSize: sizes.xl,
      fontWeight: '700' as const,
      lineHeight: 28,
    },
    body: {
      fontSize: sizes.md,
      fontWeight: '400' as const,
      lineHeight: 22,
    },
    bodySmall: {
      fontSize: sizes.sm,
      fontWeight: '400' as const,
      lineHeight: 18,
    },
    label: {
      fontSize: sizes.xs,
      fontWeight: '600' as const,
      lineHeight: 14,
    },
  }

  const fontWeightMap = {
    'normal': '400',
    'bold': '700',
    '600': '600',
  } as const

  return (
    <RNText
      numberOfLines={numberOfLines}
      style={[
        variantStyles[variant],
        {
          color,
          fontWeight: fontWeightMap[weight],
        },
        style,
      ]}
    >
      {children}
    </RNText>
  )
}
