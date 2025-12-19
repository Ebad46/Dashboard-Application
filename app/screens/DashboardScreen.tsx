import React, { useState, useEffect, useMemo } from 'react'
import {
  View,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  SafeAreaView,
  RefreshControl,
  TouchableOpacity,
  TextInput,
  FlatList,
  Modal,
} from 'react-native'
import { getAllMonthlyTrend } from '../config/supabase'
import { Text } from '../components/Text'
import { Card } from '../components/Card'
import { MetricCard } from '../components/MetricCard'
import { FilterSelector } from '../components/FilterSelector'
import { BarChart } from '../components/BarChart'
import { colors, spacing, borderRadius } from '../config/theme'
import { parseNumber, formatCurrency, formatNumber, sortMonths, getPercentChange } from '../utils/helpers'

export const DashboardScreen = () => {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [months, setMonths] = useState<string[]>([])
  const [stores, setStores] = useState<string[]>([])
  const [selectedMonth, setSelectedMonth] = useState<string>('')
  const [selectedStores, setSelectedStores] = useState<string[]>([])
  const [activeTab, setActiveTab] = useState<'overview' | 'comparison' | 'decline'>('overview')
  const [searchQuery, setSearchQuery] = useState('')
  const [showStoreModal, setShowStoreModal] = useState(false)
  const [sortBy, setSortBy] = useState<'high' | 'low'>('high')
  const [metricType, setMetricType] = useState<'sales' | 'gallons'>('sales')

  const fetchData = async () => {
    try {
      setError(null)
      const { data: fetchedData, error: fetchError } = await getAllMonthlyTrend()

      if (fetchError) {
        setError(`Database error: ${fetchError.message}`)
        return
      }

      if (fetchedData && fetchedData.length > 0) {
        setData(fetchedData)

        const uniqueMonths = Array.from(
          new Set(
            fetchedData
              .map((item: any) => item.Month)
              .filter((month: any) => month && String(month).trim() !== '')
              .map((month: any) => String(month).trim().toUpperCase())
          )
        ) as string[]

        const sortedMonths = sortMonths(uniqueMonths)
        setMonths(sortedMonths)
        if (sortedMonths.length > 0) {
          setSelectedMonth(sortedMonths[0])
        }

        const uniqueStores = [
          ...new Set(
            fetchedData
              .map((item: any) => item['Store Name'])
              .filter((store: any) => store && store.trim() !== '')
          ),
        ].sort() as string[]

        setStores(uniqueStores)
        setSelectedStores(uniqueStores)
      } else {
        setError('No data found')
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      setError(`Error: ${errorMessage}`)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const onRefresh = () => {
    setRefreshing(true)
    fetchData()
  }

  // Filter stores based on search query
  const filteredStores = useMemo(() => {
    return stores.filter((store) =>
      store.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [stores, searchQuery])

  // Toggle store selection
  const toggleStore = (store: string) => {
    setSelectedStores((prev) =>
      prev.includes(store) ? prev.filter((s) => s !== store) : [...prev, store]
    )
  }

  // Select/Deselect all
  const selectAllStores = () => setSelectedStores(filteredStores)
  const deselectAllStores = () => setSelectedStores([])

  // Filter data based on selections
  const filteredData = useMemo(() => {
    if (!selectedMonth || data.length === 0) return []
    return data.filter(
      (item) =>
        item.Month &&
        String(item.Month).trim().toUpperCase() === selectedMonth.trim().toUpperCase() &&
        selectedStores.includes(item['Store Name'] as string)
    )
  }, [selectedMonth, data, selectedStores])

  // Calculate comparison metrics
  const comparisonData = useMemo(() => {
    return filteredData.map((item) => {
      const current2025 = typeof item['Inside Sales 2025'] === 'number' 
        ? item['Inside Sales 2025'] 
        : parseNumber(item['Inside Sales 2025'])
      const previous2024 = typeof item['Inside Sales 2024'] === 'number' 
        ? item['Inside Sales 2024'] 
        : parseNumber(item['Inside Sales 2024'])

      const currentGallons = typeof item['Gallons NOV 2025'] === 'number' 
        ? item['Gallons NOV 2025'] 
        : parseNumber(item['Gallons NOV 2025'])
      const previousGallons = typeof item['Gallons NOV 2024'] === 'number' 
        ? item['Gallons NOV 2024'] 
        : parseNumber(item['Gallons NOV 2024'])

      const salesChange = getPercentChange(current2025, previous2024)
      const gallonsChange = getPercentChange(currentGallons, previousGallons)

      return {
        store: item['Store Name'],
        sales2025: current2025,
        sales2024: previous2024,
        salesChange,
        gallons2025: currentGallons,
        gallons2024: previousGallons,
        gallonsChange,
      }
    })
  }, [filteredData])

  // Sort and filter comparison data
  const sortedComparisonData = useMemo(() => {
    let sorted = [...comparisonData]
    
    if (metricType === 'sales') {
      sorted.sort((a, b) =>
        sortBy === 'high' ? b.sales2025 - a.sales2025 : a.sales2025 - b.sales2025
      )
    } else {
      sorted.sort((a, b) =>
        sortBy === 'high' ? b.gallons2025 - a.gallons2025 : a.gallons2025 - b.gallons2025
      )
    }
    
    return sorted
  }, [comparisonData, sortBy, metricType])

  // Analyze declining stores
  const declineAnalysis = useMemo(() => {
    const storeData: { [key: string]: any } = {}

    filteredData.forEach((item) => {
      const store = item['Store Name']
      if (!store) return

      const current2025 = typeof item['Inside Sales 2025'] === 'number' 
        ? item['Inside Sales 2025'] 
        : parseNumber(item['Inside Sales 2025'])
      const previous2024 = typeof item['Inside Sales 2024'] === 'number' 
        ? item['Inside Sales 2024'] 
        : parseNumber(item['Inside Sales 2024'])

      const currentGallons = typeof item['Gallons NOV 2025'] === 'number' 
        ? item['Gallons NOV 2025'] 
        : parseNumber(item['Gallons NOV 2025'])
      const previousGallons = typeof item['Gallons NOV 2024'] === 'number' 
        ? item['Gallons NOV 2024'] 
        : parseNumber(item['Gallons NOV 2024'])

      if (!storeData[store]) {
        storeData[store] = {
          storeName: store,
          sales2025: current2025,
          sales2024: previous2024,
          gallons2025: currentGallons,
          gallons2024: previousGallons,
          salesChange: getPercentChange(current2025, previous2024),
          gallonsChange: getPercentChange(currentGallons, previousGallons),
          salesDifference: current2025 - previous2024,
          gallonsDifference: currentGallons - previousGallons,
        }
      }
    })

    let sorted = Object.values(storeData)

    // Sort based on metric type and sort direction
    if (metricType === 'sales') {
      sorted.sort((a: any, b: any) => {
        if (sortBy === 'high') {
          return b.salesDifference - a.salesDifference
        } else {
          return a.salesDifference - b.salesDifference
        }
      })
    } else {
      sorted.sort((a: any, b: any) => {
        if (sortBy === 'high') {
          return b.gallonsDifference - a.gallonsDifference
        } else {
          return a.gallonsDifference - b.gallonsDifference
        }
      })
    }

    return sorted
  }, [filteredData, sortBy, metricType])

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={{ marginTop: spacing.lg }}>Loading dashboard...</Text>
        </View>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text variant="h1" color={colors.primary} style={styles.title}>
            📊 Vape Dashboard
          </Text>
          <Text variant="body" color={colors.textSecondary}>
            Store Performance Analytics
          </Text>
        </View>

        {/* Error Message */}
        {error && (
          <Card variant="error" style={styles.errorCard}>
            <Text color={colors.error}>⚠️ {error}</Text>
          </Card>
        )}

        {/* Month Filter */}
        <Card variant="primary" style={styles.filterCard}>
          <FilterSelector
            label="Month"
            options={months}
            selectedValue={selectedMonth}
            onSelect={setSelectedMonth}
          />
        </Card>

        {/* Store Filter Button */}
        <TouchableOpacity
          style={styles.storeFilterButton}
          onPress={() => setShowStoreModal(true)}
        >
          <View style={styles.storeFilterContent}>
            <Text variant="label" color={colors.primary} weight="bold">
              🏪 Store Filter ({selectedStores.length} selected)
            </Text>
          </View>
          <Text variant="label" color={colors.primary} weight="bold">
            ▼ Stores
          </Text>
        </TouchableOpacity>

        {/* Store Selection Modal */}
        <Modal
          visible={showStoreModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowStoreModal(false)}
        >
          <SafeAreaView style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setShowStoreModal(false)}>
                <Text color={colors.primary} weight="bold">
                  ✕
                </Text>
              </TouchableOpacity>
              <Text variant="h3" color={colors.text}>
                Select Stores
              </Text>
              <View style={{ width: 30 }} />
            </View>

            <View style={styles.searchContainer}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search stores..."
                placeholderTextColor={colors.textTertiary}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>

            <View style={styles.selectButtonsContainer}>
              <TouchableOpacity
                style={[styles.selectButton, { backgroundColor: colors.primary }]}
                onPress={selectAllStores}
              >
                <Text color={colors.background} weight="bold">
                  Select All
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.selectButton, { backgroundColor: colors.accent }]}
                onPress={deselectAllStores}
              >
                <Text color={colors.background} weight="bold">
                  Deselect All
                </Text>
              </TouchableOpacity>
            </View>

            <FlatList
              data={filteredStores}
              keyExtractor={(item) => item}
              renderItem={({ item: store }) => (
                <TouchableOpacity
                  style={styles.storeItem}
                  onPress={() => toggleStore(store)}
                >
                  <View style={styles.checkbox}>
                    {selectedStores.includes(store) && (
                      <Text color={colors.primary} weight="bold">
                        ✓
                      </Text>
                    )}
                  </View>
                  <Text variant="bodySmall" color={colors.text} style={{ flex: 1 }}>
                    {store}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </SafeAreaView>
        </Modal>

        {/* Selected Stores Display */}
        {selectedStores.length > 0 && (
          <View style={styles.selectedStoresContainer}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {selectedStores.map((store) => (
                <TouchableOpacity
                  key={store}
                  style={styles.selectedStoreBadge}
                  onPress={() => toggleStore(store)}
                >
                  <Text variant="bodySmall" color={colors.background} weight="bold">
                    {store.substring(0, 40)}... ✕
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          {(['overview', 'comparison', 'decline'] as const).map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && styles.tabActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                variant="label"
                color={activeTab === tab ? colors.primary : colors.textSecondary}
                weight="bold"
              >
                {tab === 'overview' ? '📈 Overview' : tab === 'comparison' ? '📊 Differnce with ％  ' : ' 💰 Differnce with 💲'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Comparison Tab with Filters */}
        {activeTab === 'comparison' && sortedComparisonData.length > 0 && (
          <>
            <View style={styles.filterButtonsRow}>
              <TouchableOpacity
                style={[
                  styles.filterButton,
                  metricType === 'sales' && { backgroundColor: colors.accent },
                ]}
                onPress={() => setMetricType('sales')}
              >
                <Text
                  color={metricType === 'sales' ? colors.background : colors.text}
                  weight="bold"
                >
                  💰 Sales
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.filterButton,
                  metricType === 'gallons' && { backgroundColor: colors.secondary },
                ]}
                onPress={() => setMetricType('gallons')}
              >
                <Text
                  color={metricType === 'gallons' ? colors.background : colors.text}
                  weight="bold"
                >
                  ⛽ Gallons
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.filterButton,
                  sortBy === 'high' && { borderColor: colors.primary, borderWidth: 2 },
                ]}
                onPress={() => setSortBy('high')}
              >
                <Text color={colors.primary} weight="bold">
                  ↓ High to Low
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.filterButton,
                  sortBy === 'low' && { borderColor: colors.primary, borderWidth: 2 },
                ]}
                onPress={() => setSortBy('low')}
              >
                <Text color={colors.primary} weight="bold">
                  ↑ Low to High
                </Text>
              </TouchableOpacity>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.comparisonScroll}>
              {sortedComparisonData.map((item, idx) => (
                <Card key={idx} variant="primary" style={styles.comparisonCard}>
                  <View style={styles.rankBadge}>
                    <Text color={colors.background} weight="bold">
                      #{idx + 1}
                    </Text>
                  </View>
                  <Text variant="bodySmall" color={colors.textSecondary} style={styles.label}>
                    STORE NAME
                  </Text>
                  <Text variant="h3" color={colors.primary} style={styles.storeName}>
                    {item.store.substring(0, 35)}
                  </Text>

                  {metricType === 'sales' ? (
                    <>
                      <Text
                        variant="h2"
                        color={item.salesChange >= 0 ? colors.success : colors.error}
                        style={styles.changePercent}
                      >
                        {item.salesChange >= 0 ? '+' : ''}{item.salesChange.toFixed(1)}%
                      </Text>
                      <View style={styles.comparisonRow}>
                        <View style={styles.comparisonCol}>
                          <Text variant="bodySmall" color={colors.textSecondary}>
                            2025 (SALES)
                          </Text>
                          <Text variant="h3" color={colors.primary}>
                            {formatCurrency(item.sales2025)}
                          </Text>
                        </View>
                        <View style={styles.comparisonCol}>
                          <Text variant="bodySmall" color={colors.textSecondary}>
                            2024 (SALES)
                          </Text>
                          <Text variant="h3" color={colors.textSecondary}>
                            {formatCurrency(item.sales2024)}
                          </Text>
                        </View>
                      </View>
                    </>
                  ) : (
                    <>
                      <Text
                        variant="h2"
                        color={item.gallonsChange >= 0 ? colors.success : colors.error}
                        style={styles.changePercent}
                      >
                        {item.gallonsChange >= 0 ? '+' : ''}{item.gallonsChange.toFixed(1)}%
                      </Text>
                      <View style={styles.comparisonRow}>
                        <View style={styles.comparisonCol}>
                          <Text variant="bodySmall" color={colors.textSecondary}>
                            2025 (GALLONS)
                          </Text>
                          <Text variant="h3" color={colors.primary}>
                            {formatNumber(item.gallons2025)}
                          </Text>
                        </View>
                        <View style={styles.comparisonCol}>
                          <Text variant="bodySmall" color={colors.textSecondary}>
                            2024 (GALLONS)
                          </Text>
                          <Text variant="h3" color={colors.textSecondary}>
                            {formatNumber(item.gallons2024)}
                          </Text>
                        </View>
                      </View>
                    </>
                  )}
                </Card>
              ))}
            </ScrollView>
          </>
        )}

        {/* Decline Analysis Tab */}
        {activeTab === 'decline' && declineAnalysis.length > 0 && (
          <View>
            <Text variant="h2" color={colors.accent} style={styles.sectionTitle}>
              {selectedMonth} Decline Analysis
            </Text>
            <Text variant="h3" color={colors.accent} style={styles.totalLoss}>
              Total Loss: {formatCurrency(
                declineAnalysis.reduce((sum: number, item: any) => {
                  const loss = metricType === 'sales' ? item.salesDifference : item.gallonsDifference
                  return sum + Math.abs(loss)
                }, 0)
              )}
            </Text>

            <View style={styles.filterButtonsRow}>
              <TouchableOpacity
                style={[
                  styles.filterButton,
                  metricType === 'sales' && { backgroundColor: colors.accent },
                ]}
                onPress={() => setMetricType('sales')}
              >
                <Text
                  color={metricType === 'sales' ? colors.background : colors.text}
                  weight="bold"
                >
                  💰 Sales
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.filterButton,
                  metricType === 'gallons' && { backgroundColor: colors.secondary },
                ]}
                onPress={() => setMetricType('gallons')}
              >
                <Text
                  color={metricType === 'gallons' ? colors.background : colors.text}
                  weight="bold"
                >
                  ⛽ Gallons
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.filterButton,
                  sortBy === 'high' && { borderColor: colors.primary, borderWidth: 2 },
                ]}
                onPress={() => setSortBy('high')}
              >
                <Text color={colors.primary} weight="bold">
                  ↓ High to Low
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.filterButton,
                  sortBy === 'low' && { borderColor: colors.primary, borderWidth: 2 },
                ]}
                onPress={() => setSortBy('low')}
              >
                <Text color={colors.primary} weight="bold">
                  ↑ Low to High
                </Text>
              </TouchableOpacity>
            </View>

            {declineAnalysis.map((store, index) => (
              <Card key={index} style={styles.declineCardContent}>
                <View style={styles.rankBadge}>
                  <Text color={colors.background} weight="bold">
                    #{index + 1}
                  </Text>
                </View>
                <Text variant="h3" color={colors.text}>
                  {store.storeName}
                </Text>
                
                {metricType === 'sales' ? (
                  <>
                    <Text
                      variant="h2"
                      color={store.salesChange >= 0 ? colors.success : colors.error}
                      style={styles.changePercent}
                    >
                      {store.salesChange >= 0 ? '+' : ''}{store.salesChange.toFixed(1)}%
                    </Text>

                    <View style={styles.comparisonRow}>
                      <View style={styles.comparisonCol}>
                        <Text variant="bodySmall" color={colors.textSecondary}>
                          2025 (SALES)
                        </Text>
                        <Text variant="h3" color={colors.primary}>
                          {formatCurrency(store.sales2025)}
                        </Text>
                      </View>
                      <View style={styles.comparisonCol}>
                        <Text variant="bodySmall" color={colors.textSecondary}>
                          2024 (SALES)
                        </Text>
                        <Text variant="h3" color={colors.textSecondary}>
                          {formatCurrency(store.sales2024)}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.profitBox}>
                      <Text variant="label" color={colors.text} weight="bold">
                        PROFIT 📈
                      </Text>
                      <Text
                        variant="h3"
                        color={store.salesDifference >= 0 ? colors.success : colors.error}
                        weight="bold"
                      >
                        {store.salesDifference >= 0 ? '+' : ''}{formatCurrency(store.salesDifference)}
                      </Text>
                    </View>
                  </>
                ) : (
                  <>
                    <Text
                      variant="h2"
                      color={store.gallonsChange >= 0 ? colors.success : colors.error}
                      style={styles.changePercent}
                    >
                      {store.gallonsChange >= 0 ? '+' : ''}{store.gallonsChange.toFixed(1)}%
                    </Text>

                    <View style={styles.comparisonRow}>
                      <View style={styles.comparisonCol}>
                        <Text variant="bodySmall" color={colors.textSecondary}>
                          2025 (GALLONS)
                        </Text>
                        <Text variant="h3" color={colors.primary}>
                          {formatNumber(store.gallons2025)}
                        </Text>
                      </View>
                      <View style={styles.comparisonCol}>
                        <Text variant="bodySmall" color={colors.textSecondary}>
                          2024 (GALLONS)
                        </Text>
                        <Text variant="h3" color={colors.textSecondary}>
                          {formatNumber(store.gallons2024)}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.profitBox}>
                      <Text variant="label" color={colors.text} weight="bold">
                        PROFIT 📈
                      </Text>
                      <Text
                        variant="h3"
                        color={store.gallonsDifference >= 0 ? colors.success : colors.error}
                        weight="bold"
                      >
                        {store.gallonsDifference >= 0 ? '+' : ''}{formatNumber(store.gallonsDifference)}
                      </Text>
                    </View>
                  </>
                )}
              </Card>
            ))}
          </View>
        )}

        {/* Empty State */}
        {filteredData.length === 0 && (
          <Card>
            <View style={styles.emptyState}>
              <Text variant="body" color={colors.textSecondary}>
                No data available for the selected period
              </Text>
            </View>
          </Card>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <Text variant="bodySmall" color={colors.textTertiary}>
            Last updated: {new Date().toLocaleString()}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    marginBottom: spacing.lg,
  },
  title: {
    marginBottom: spacing.sm,
  },
  errorCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  filterCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  storeFilterButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
  },
  storeFilterContent: {
    flex: 1,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  searchContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    color: colors.text,
    fontSize: 14,
  },
  selectButtonsContainer: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  selectButton: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  storeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: colors.primary,
    borderRadius: borderRadius.sm,
    marginRight: spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  selectedStoresContainer: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  selectedStoreBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.round,
    marginRight: spacing.md,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.md,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
    alignItems: 'center',
  },
  tabActive: {
    borderBottomColor: colors.primary,
  },
  filterButtonsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    flexWrap: 'wrap',
  },
  filterButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  comparisonScroll: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  comparisonCard: {
    width: 280,
    marginRight: spacing.lg,
    paddingVertical: spacing.lg,
  },
  rankBadge: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    width: 40,
    height: 40,
    borderRadius: borderRadius.round,
    backgroundColor: colors.success,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    marginTop: spacing.xl,
    marginBottom: spacing.xs,
  },
  storeName: {
    marginBottom: spacing.md,
  },
  changePercent: {
    marginVertical: spacing.md,
    marginBottom: spacing.lg,
  },
  comparisonRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  comparisonCol: {
    flex: 1,
    padding: spacing.md,
    backgroundColor: colors.surfaceLight,
    borderRadius: borderRadius.md,
  },
  sectionTitle: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  totalLoss: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  declineCardContent: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  profitBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surfaceLight,
    borderRadius: borderRadius.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.success,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    marginHorizontal: spacing.lg,
    marginTop: spacing.xl,
  },
})
