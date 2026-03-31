import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { rh, rw } from '../../../../Helpers/ResponsiveHW';

const CategoryItem = memo(({ category, isActive, onPress }) => (
  <View style={styles.wrapper}>
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[
        styles.categoryCard,
        isActive && styles.categoryCardActive
      ]}
    >
      <View style={[
        styles.categoryIconContainer, 
        { backgroundColor: category.color || '#8B5CF6' }
      ]}>
        <Text style={styles.categoryIcon}>
          {category.name === 'All' ? '📦' : 
           category.name === 'Seeds' ? '🌱' :
           category.name === 'Pesticide' ? '💧' :
           category.name === 'Herbicide' ? '🧪' : '🌾'}
        </Text>
      </View>
      <Text style={[styles.categoryName, isActive && styles.categoryNameActive]}>
        {category.name}
      </Text>
    </TouchableOpacity>
  </View>
));

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
  },
  categoryCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 10,
    alignItems: 'center',
    transform: [{ scale: 0.9 }],
    opacity: 0.6,
  },
  categoryCardActive: {
    transform: [{ scale: 1 }],
    opacity: 1,
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  categoryIconContainer: {
    width: rw(50),
    height: rh(50),
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  categoryIcon: {
    fontSize: 28,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    textAlign: 'center',
  },
  categoryNameActive: {
    color: '#111827',
    fontSize: 14,
    fontWeight: '700',
  },
  subcategoryCount: {
    fontSize: 10,
    color: '#9CA3AF',
    marginTop: 2,
  },
});

export default CategoryItem;