import React, { useState } from 'react'
import { View, StyleSheet, TouchableOpacity, FlatList, Modal } from 'react-native'
import { Text } from './Text'
import { colors, spacing, borderRadius } from '../config/theme'

interface FilterSelectorProps {
  label: string
  options: string[]
  selectedValue?: string
  onSelect: (value: string) => void
}

export const FilterSelector: React.FC<FilterSelectorProps> = ({ 
  label, 
  options,
  selectedValue,
  onSelect,
}) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <View style={styles.container}>
      <Text variant="label" color={colors.textTertiary} style={styles.label}>
        {label}
      </Text>
      
      <TouchableOpacity 
        style={[styles.selector, selectedValue && styles.selectorActive]}
        onPress={() => setIsOpen(true)}
      >
        <Text color={selectedValue ? colors.primary : colors.textSecondary}>
          {selectedValue || 'Select...'}
        </Text>
      </TouchableOpacity>

      <Modal visible={isOpen} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text variant="h3" color={colors.primary}>
                Select {label}
              </Text>
              <TouchableOpacity 
                onPress={() => setIsOpen(false)}
                style={styles.closeButton}
              >
                <Text style={styles.closeIcon}>✕</Text>
              </TouchableOpacity>
            </View>

            <FlatList
              data={options}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.option,
                    item === selectedValue && styles.optionSelected,
                  ]}
                  onPress={() => {
                    onSelect(item)
                    setIsOpen(false)
                  }}
                >
                  <Text 
                    color={item === selectedValue ? colors.primary : colors.text}
                    weight={item === selectedValue ? 'bold' : 'normal'}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              )}
              scrollEnabled
              nestedScrollEnabled
            />
          </View>
        </View>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  label: {
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  selector: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
  },
  selectorActive: {
    borderColor: colors.primary,
    backgroundColor: 'rgba(0, 212, 255, 0.05)',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    borderColor: colors.primary,
    width: '90%',
    maxHeight: '80%',
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  closeButton: {
    padding: spacing.sm,
  },
  closeIcon: {
    fontSize: 24,
    color: colors.textSecondary,
  },
  option: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  optionSelected: {
    backgroundColor: 'rgba(0, 212, 255, 0.1)',
  },
})
