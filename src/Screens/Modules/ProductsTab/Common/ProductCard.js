import React, { memo } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { rh, rw } from '../../../../Helpers/ResponsiveHW';

const ProductCard = memo(({ product, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
    <Image source={{ uri: product.image }} style={styles.image} />

    <View style={styles.bottomOverlay}>
      <Text style={styles.title}>{product.title}</Text>

      <View style={styles.row}>
        <Text style={styles.subtitle}>{product.subtitle}</Text>
      </View>
    </View>
  </TouchableOpacity>
));

const styles = StyleSheet.create({
  card: {
    width: rw(155),
    height: rh(200),
    borderRadius: 14,
    overflow: 'hidden',
    marginRight: 12,
    elevation: 2,
    backgroundColor: '#FFF',
  },
  image: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  bottomOverlay: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: 12,
    backgroundColor: 'rgba(0,0,0,0.55)',
  },
  title: { color: '#fff', fontWeight: '600', fontSize: 12 },
  subtitle: { color: '#fff', fontSize: 10 },
  row: {
    flexDirection: 'col',
    justifyContent: 'space-between',
  },
});

export default ProductCard;
