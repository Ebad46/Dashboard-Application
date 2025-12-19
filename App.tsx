import React, { useState } from 'react'
import { View, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { DashboardScreen } from './app/screens/DashboardScreen'
import { DebugScreen } from './app/screens/DebugScreen'
import { Text } from './app/components/Text'
import { colors, spacing } from './app/config/theme'

type Screen = 'dashboard' | 'debug'

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('dashboard')

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.background }}>
      <SafeAreaView style={styles.container}>
        {/* Tab Navigation */}
        <View style={styles.tabBar}>
          <TouchableOpacity
            style={[styles.tab, activeScreen === 'dashboard' && styles.tabActive]}
            onPress={() => setActiveScreen('dashboard')}
          >
            <Text
              variant="label"
              color={activeScreen === 'dashboard' ? colors.primary : colors.textSecondary}
              weight="bold"
            >
              📊 Dashboard
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeScreen === 'debug' && styles.tabActive]}
            onPress={() => setActiveScreen('debug')}
          >
            <Text
              variant="label"
              color={activeScreen === 'debug' ? colors.primary : colors.textSecondary}
              weight="bold"
            >
              🔧 Debug
            </Text>
          </TouchableOpacity>
        </View>

        {/* Screen Content */}
        <View style={styles.content}>
          {activeScreen === 'dashboard' ? <DashboardScreen /> : <DebugScreen />}
        </View>
      </SafeAreaView>
    </GestureHandlerRootView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  tabBar: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.surface,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: colors.primary,
  },
  content: {
    flex: 1,
  },
})

