import React, { useState, useEffect, useRef } from 'react';
import { View, ScrollView, StyleSheet, FlatList, Text, Dimensions, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../Components/UI/Header';
import SearchBar from '../../Components/UI/SearchBar';
import CategoryItem from './Common/CategoryItem';
import SubCategorySection from './Common/SubCategorySection';
import SectionHeader from '../../Components/UI/SectionHeader';
import { rw } from '../../../Helpers/ResponsiveHW';
const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CATEGORY_ITEM_WIDTH = 140;
const SPACING = 16;
const HEADER_MAX_HEIGHT = 400;
const HEADER_MIN_HEIGHT = 0;
const HEADER_SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT;

export default function AllProductPage({ navigation }) {
  const [activeCategory, setActiveCategory] = useState(0);
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [search, setSearch] = useState("");
  const scrollViewRef = useRef(null);
  const mainScrollRef = useRef(null);
  const scrollY = useRef(new Animated.Value(0)).current;

  // Header animation
  const headerHeight = scrollY.interpolate({
    inputRange: [0, HEADER_SCROLL_DISTANCE],
    outputRange: [HEADER_MAX_HEIGHT, HEADER_MIN_HEIGHT],
    extrapolate: 'clamp',
  });

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, HEADER_SCROLL_DISTANCE / 2, HEADER_SCROLL_DISTANCE],
    outputRange: [1, 0.5, 0],
    extrapolate: 'clamp',
  });

  // ----------- CATEGORIES WITH SUBCATEGORIES -------------
  const categories = [
    {
      id: '0',
      name: 'All',
      color: '#8B5CF6',
      subcategories: []
    },
    {
      id: '1',
      name: 'Seeds',
      color: '#10B981',
      subcategories: [
        { id: 's1', name: 'Corn Seeds', count: 1 },
        { id: 's2', name: 'Wheat Seeds', count: 1 },
        { id: 's3', name: 'Rice Seeds', count: 0 },
        { id: 's4', name: 'Vegetable Seeds', count: 0 }
      ]
    },
    {
      id: '2',
      name: 'Pesticide',
      color: '#EF4444',
      subcategories: [
        { id: 'p1', name: 'Insecticide', count: 0 },
        { id: 'p2', name: 'Fungicide', count: 1 },
        { id: 'p3', name: 'Bactericide', count: 0 }
      ]
    },
    {
      id: '3',
      name: 'Herbicide',
      color: '#F59E0B',
      subcategories: [
        { id: 'h1', name: 'Pre-emergent', count: 0 },
        { id: 'h2', name: 'Post-emergent', count: 1 },
        { id: 'h3', name: 'Non-selective', count: 0 }
      ]
    },
    {
      id: '4',
      name: 'Fertilizers',
      color: '#3B82F6',
      subcategories: [
        { id: 'f1', name: 'NPK 19:19:19', count: 1 },
        { id: 'f2', name: 'Organic', count: 0 },
        { id: 'f3', name: 'Liquid', count: 0 },
        { id: 'f4', name: 'Micronutrients', count: 0 }
      ]
    }
  ];

  // ----------- ALL PRODUCTS DATA -------------
  const allProducts = {
    Seeds: [
      {
        id: '1',
        title: 'Corn Seeds',
        subtitle: 'Maize',
        price: '200-310',
        subcategory: 'Corn Seeds',
        image: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=400&h=500',
      },
      {
        id: '2',
        title: 'Wheat Seeds',
        subtitle: 'Wheat',
        price: '120-180',
        subcategory: 'Wheat Seeds',
        image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400&h=500',
      },
      {
        id: '3',
        title: 'Wheat Seeds Premium',
        subtitle: 'Wheat',
        price: '120-180',
        subcategory: 'Wheat Seeds',
        image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400&h=500',
      },
    ],
    Pesticide: [
      {
        id: '4',
        title: 'Fungicide',
        subtitle: 'Crop Care',
        price: '250',
        subcategory: 'Fungicide',
        image: 'https://images.unsplash.com/photo-1602524209344-f6bb0e1ad7f9?w=400&h=500',
      },
    ],
    Herbicide: [
      {
        id: '5',
        title: 'Weed Killer',
        subtitle: 'Herbicide',
        price: '300',
        subcategory: 'Post-emergent',
        image: 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=400&h=500',
      },
    ],
    Fertilizers: [
      {
        id: '6',
        title: 'NPK 19:19:19',
        subtitle: 'Fertilizer',
        price: '450',
        subcategory: 'NPK 19:19:19',
        image: 'https://images.unsplash.com/photo-1584446922442-c05f9f83e7ec?w=400&h=500',
      },
    ],
  };

  // ---------- MERGE ALL PRODUCTS -------------
  const mergeAllProducts = () => {
    return [
      ...allProducts.Seeds,
      ...allProducts.Pesticide,
      ...allProducts.Herbicide,
      ...allProducts.Fertilizers,
    ];
  };

  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);

  useEffect(() => {
    setFilteredProducts(mergeAllProducts());
  }, []);

  // ------------ CATEGORY FILTER LOGIC -------------
  const onCategoryPress = (index) => {
    setActiveCategory(index);
    const selected = categories[index].name;

    // Toggle expansion
    if (expandedCategory === index) {
      setExpandedCategory(null);
      setSelectedSubcategory(null);
    } else {
      setExpandedCategory(index);
      setSelectedSubcategory(null);
    }

    // Filter products by main category
    if (selected === "All") {
      setFilteredProducts(mergeAllProducts());
    } else {
      setFilteredProducts(allProducts[selected] || []);
    }

    // Scroll to center
    const offset = index * (CATEGORY_ITEM_WIDTH + SPACING) - (SCREEN_WIDTH / 2) + (CATEGORY_ITEM_WIDTH / 2);
    scrollViewRef.current?.scrollTo({
      x: Math.max(0, offset),
      animated: true
    });
  };

  // ------------ SUBCATEGORY FILTER LOGIC -------------
  const onSubcategoryPress = (subcategoryName) => {
    setSelectedSubcategory(subcategoryName);
    const categoryName = categories[activeCategory].name;

    if (categoryName === "All") {
      setFilteredProducts(mergeAllProducts());
    } else {
      const categoryProducts = allProducts[categoryName] || [];
      const filtered = categoryProducts.filter(p => p.subcategory === subcategoryName);
      setFilteredProducts(filtered);
    }
  };

  return (
    <SafeAreaView style={styles.mainContainer} edges={['top']}>
      {/* Animated Header Section */}
      <Animated.View
        style={[
          styles.headerSection,
          {
            height: headerHeight,
            opacity: headerOpacity,
          }
        ]}
      >
        <View style={styles.headerContent}>
          <Header
            name="Prtysh Lutare"
            greeting="Welcome"
            profileImage="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100"
            onNotification={() => navigation.navigate("NotificationScreen")}
          />

          <SearchBar
            placeholder="Search Farmer..."
            value={search}
            onChangeText={setSearch}
            debounce={300}
          />

          {/* Horizontal Category Swiper */}
          <View style={styles.swiperContainer}>
            <ScrollView
              ref={scrollViewRef}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryScrollContent}
              snapToInterval={CATEGORY_ITEM_WIDTH + SPACING}
              decelerationRate="fast"
            >
              {categories.map((item, index) => (
                <CategoryItem
                  key={item.id}
                  category={item}
                  isActive={activeCategory === index}
                  onPress={() => onCategoryPress(index)}
                />
              ))}
            </ScrollView>
          </View>

          {/* Dots Indicator */}
          <View style={styles.dotsContainer}>
            {categories.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  activeCategory === index && styles.dotActive
                ]}
              />
            ))}
          </View>

          {/* Subcategories Section */}
          <SubCategorySection
            category={categories[expandedCategory]}
            selectedSubcategory={selectedSubcategory}
            onSelectSubcategory={onSubcategoryPress}
            onClose={() => {
              setExpandedCategory(null);
              setSelectedSubcategory(null);
            }}
          />
        </View>
      </Animated.View>

      {/* Main Scrollable Content */}
      <Animated.ScrollView
        ref={mainScrollRef}
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
      >
        {/* Spacer to account for header */}
        <View style={{ height: HEADER_MAX_HEIGHT }} />

        {/* Products Section with elevated card style */}
        <View style={styles.productContainer}>
          <SectionHeader title={"Products"} seeMore={false} />

          <FlatList
            data={filteredProducts}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={styles.productRow}
            renderItem={({ item }) => (
              <View style={styles.productWrapper}>
                <ProductCard
                  product={item}
                  onPress={() =>
                    navigation.navigate("ProductDetailsScreen", { product: item })
                  }
                />
              </View>
            )}
            scrollEnabled={false}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No products found</Text>
              </View>
            }
          />
        </View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  scrollContainer: {
    flex: 1,
  },
  headerSection: {
    position: 'absolute',
    top: 20,
    left: 0,
    right: 0,
    backgroundColor: '#FFF',
    paddingHorizontal: rw(16),
    paddingBottom: 10,
    zIndex: 10,
    overflow: 'hidden',
  },
  headerContent: {
    // Contains all header elements
  },
  swiperContainer: {
    marginTop: 10,
  },
  categoryScrollContent: {
    gap: SPACING,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginTop: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D1D5DB',
  },
  dotActive: {
    width: 24,
    backgroundColor: '#8B5CF6',
  },
  productContainer: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -20,
    padding: 20,
    // minHeight: 600,
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -4
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  productRow: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  productWrapper: {
    flex: 0.48,
  },
  emptyContainer: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#9CA3AF',
  },
});