import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { rw } from '../../../Helpers/ResponsiveHW';

const SectionHeader = memo(({ title, onSeeMore,seeMore=true }) => (
  <View style={styles.container}>
    <Text style={styles.title}>{title}</Text>
    {seeMore && (
    <TouchableOpacity onPress={onSeeMore}>
      <Text style={styles.seeMore}>See more</Text>
    </TouchableOpacity>
    )}
  </View>
));

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical:20,
  },
  title: {
    fontSize: rw(16),
    fontWeight: '700',
    color: '#000',
  },
  seeMore: {
    fontSize: rw(12),
    color: '#3B82F6',
    fontWeight: '600',
  },
});

export default SectionHeader;
