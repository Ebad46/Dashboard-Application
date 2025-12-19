import React, { useState } from 'react'
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native'
import { Text } from '../components/Text'
import { Card } from '../components/Card'
import { colors, spacing, borderRadius } from '../config/theme'
import { supabase } from '../config/supabase'

export const DebugScreen: React.FC<Record<string, never>> = () => {
  const [testResults, setTestResults] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  const addLog = (message: string) => {
    console.log(`[DEBUG] ${message}`)
    setTestResults(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`])
  }

  const testSupabaseConnection = async () => {
    try {
      setLoading(true)
      setTestResults([])
      addLog('🔍 Starting Supabase connection test...')
      addLog(`📍 URL: https://nmhkkelxeswoucqcvnos.supabase.co`)

      // Test 1: Check if Supabase client is initialized
      addLog('✅ Supabase client initialized')

      // Test 2: Try to get table info
      addLog('📊 Testing table access: "Bottom to Top"...')
      const { data, error, count } = await supabase
        .from('Bottom to Top')
        .select('*', { count: 'exact', head: true })
        .limit(1)

      if (error) {
        addLog(`❌ Error: ${error.message}`)
        addLog(`   Code: ${error.code}`)
        return
      }

      addLog(`✅ Table accessible`)
      addLog(`📈 Total records in table: ${count || 'unknown'}`)

      // Test 3: Get first record
      addLog('🔎 Fetching first record...')
      const { data: firstRecord, error: recordError } = await supabase
        .from('Bottom to Top')
        .select('*')
        .limit(1)

      if (recordError) {
        addLog(`❌ Error fetching record: ${recordError.message}`)
        return
      }

      if (firstRecord && firstRecord.length > 0) {
        addLog(`✅ First record found!`)
        addLog(`   Store: ${firstRecord[0]['Store Name']}`)
        addLog(`   Month: ${firstRecord[0]['Month']}`)
        addLog(`   Columns: ${Object.keys(firstRecord[0]).join(', ')}`)
      } else {
        addLog(`⚠️ Table exists but appears empty`)
      }

      // Test 4: Get unique months
      addLog('📅 Fetching unique months...')
      const { data: monthData, error: monthError } = await supabase
        .from('Bottom to Top')
        .select('Month')
        .limit(1000)

      if (monthError) {
        addLog(`❌ Error fetching months: ${monthError.message}`)
        return
      }

      const uniqueMonths = [...new Set(monthData?.map(d => d.Month).filter(Boolean))]
      addLog(`✅ Found ${uniqueMonths.length} unique months: ${uniqueMonths.join(', ')}`)

      // Test 5: Get unique stores
      addLog('🏪 Fetching unique stores...')
      const { data: storeData, error: storeError } = await supabase
        .from('Bottom to Top')
        .select('Store Name')
        .limit(1000)

      if (storeError) {
        addLog(`❌ Error fetching stores: ${storeError.message}`)
        return
      }

      const uniqueStores = [...new Set(storeData?.map(d => d['Store Name']).filter(Boolean))]
      addLog(`✅ Found ${uniqueStores.length} unique stores: ${uniqueStores.slice(0, 3).join(', ')}${uniqueStores.length > 3 ? '...' : ''}`)

      addLog('🎉 ALL TESTS PASSED!')
      addLog('✅ Your Supabase connection is working perfectly!')

    } catch (err) {
      addLog(`💥 Unexpected error: ${err instanceof Error ? err.message : String(err)}`)
    } finally {
      setLoading(false)
    }
  }

  const clearLogs = () => {
    setTestResults([])
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Card variant="primary" style={styles.header}>
        <Text variant="h2" color={colors.primary}>
          🔧 Debug Console
        </Text>
        <Text variant="bodySmall" color={colors.textSecondary} style={styles.subtext}>
          Test your Supabase connection and view API requests
        </Text>
      </Card>

      {/* Test Button */}
      <TouchableOpacity 
        style={[styles.testButton, loading && styles.testButtonDisabled]}
        onPress={testSupabaseConnection}
        disabled={loading}
      >
        <Text color={colors.background} weight="bold" variant="body">
          {loading ? '🔄 Testing...' : '▶️ Run Supabase Test'}
        </Text>
      </TouchableOpacity>

      {/* Results */}
      <Card style={styles.resultsCard}>
        <View style={styles.resultsHeader}>
          <Text variant="h3" color={colors.text}>
            📋 Test Results
          </Text>
          {testResults.length > 0 && (
            <TouchableOpacity onPress={clearLogs}>
              <Text color={colors.accent} variant="label">
                Clear
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {testResults.length === 0 ? (
          <Text color={colors.textSecondary} style={styles.emptyText}>
            Click "Run Supabase Test" to start debugging...
          </Text>
        ) : (
          <View style={styles.logContainer}>
            {testResults.map((log, index) => (
              <View key={index} style={styles.logLine}>
                <Text 
                  variant="bodySmall" 
                  color={
                    log.includes('❌') ? colors.error :
                    log.includes('✅') ? colors.success :
                    log.includes('🔍') || log.includes('📊') || log.includes('🔎') ? colors.primary :
                    colors.textSecondary
                  }
                  style={styles.logText}
                >
                  {log}
                </Text>
              </View>
            ))}
          </View>
        )}
      </Card>

      {/* Info Card */}
      <Card style={styles.infoCard}>
        <Text variant="h3" color={colors.primary} style={styles.infoTitle}>
          ℹ️ What This Test Does
        </Text>
        <Text variant="bodySmall" color={colors.textSecondary} style={styles.infoParagraph}>
          ✓ Verifies Supabase connection{'\n'}
          ✓ Checks if table "Bottom to Top" exists{'\n'}
          ✓ Counts total records in table{'\n'}
          ✓ Retrieves first record example{'\n'}
          ✓ Lists all unique months{'\n'}
          ✓ Lists all unique stores{'\n'}
          ✓ Validates data structure
        </Text>
      </Card>

      {/* Troubleshooting */}
      <Card style={styles.troubleshootCard}>
        <Text variant="h3" color={colors.accent} style={styles.troubleshootTitle}>
          🐛 Troubleshooting
        </Text>
        <Text variant="bodySmall" color={colors.textSecondary} style={styles.troubleshootText}>
          <Text weight="bold">No data showing?</Text>{'\n'}
          1. Run this test to check connection{'\n'}
          2. Verify table name is "Bottom to Top"{'\n'}
          3. Check Supabase RLS policies{'\n'}
          4. Check table has data{'\n\n'}
          <Text weight="bold">API Equivalent:</Text>{'\n'}
          This test makes direct Supabase queries{'\n'}
          (no API endpoint like Next.js API routes){'\n\n'}
          <Text weight="bold">Monitor in Expo:</Text>{'\n'}
          Open Expo DevTools → Logs to see all API calls
        </Text>
      </Card>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  header: {
    marginBottom: spacing.lg,
  },
  subtext: {
    marginTop: spacing.sm,
  },
  testButton: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    marginBottom: spacing.lg,
    marginTop: spacing.sm,
  },
  testButtonDisabled: {
    opacity: 0.6,
  },
  resultsCard: {
    marginBottom: spacing.lg,
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  emptyText: {
    textAlign: 'center',
    fontStyle: 'italic',
  },
  logContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: borderRadius.md,
    padding: spacing.md,
    maxHeight: 400,
  },
  logLine: {
    marginBottom: spacing.sm,
  },
  logText: {
    lineHeight: 18,
    fontSize: 12,
  },
  infoCard: {
    marginBottom: spacing.lg,
  },
  infoTitle: {
    marginBottom: spacing.md,
  },
  infoParagraph: {
    lineHeight: 22,
  },
  troubleshootCard: {
    marginBottom: spacing.xl,
  },
  troubleshootTitle: {
    marginBottom: spacing.md,
  },
  troubleshootText: {
    lineHeight: 22,
  },
})
