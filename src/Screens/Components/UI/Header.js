import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, TouchableOpacity, Image, Dimensions, StyleSheet, Pressable } from 'react-native';
import { Bell, Undo2, Clock, ShoppingCart } from 'lucide-react-native';
import { useTheme } from 'react-native-paper';
import { useSelector } from 'react-redux';
import { rw, rh } from "../Helpers/ResponsiveHW";
import { selectCartCount } from '../redux/slices/cartSlice';

const { width, height } = Dimensions.get('window');

const Header = ({
  title,
  showBack,
  onBackPress,
  onNotification,
  profileImage,
  showNotification = true,
  name,
  greeting,
  isVisitActive,
  visitStartTime,
  onEndVisit,
  showCart,
  onPressTime,
  onShowCart,
  color // <-- NEW COLOR PROP
}) => {

  const theme = useTheme();
  const s = useMemo(() => createStyles(theme), [theme]);

  const cartCount = useSelector(selectCartCount);
  const [timerText, setTimerText] = useState("0 min");

  // APPLY CUSTOM COLOR OR DEFAULT BLACK
  const appliedColor = color || theme.colors.text.black;

  // TIMER
  useEffect(() => {
    if (!isVisitActive || !visitStartTime) return;

    const interval = setInterval(() => {
      const diff = Date.now() - visitStartTime;
      const totalSec = Math.floor(diff / 1000);

      const hrs = Math.floor(totalSec / 3600);
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;

      if (hrs > 0) {
        setTimerText(`${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`);
      } else {
        setTimerText(`${mins}:${String(secs).padStart(2, "0")}`);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isVisitActive, visitStartTime]);

  return (
    <View style={s.header}>

      <View style={s.leftContainer}>
        {showBack ? (
          <TouchableOpacity onPress={onBackPress} style={s.backButton}>
            <Undo2 color={appliedColor} size={rw(20)} />
          </TouchableOpacity>
        ) : (
          profileImage && (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Image source={{ uri: profileImage }} style={s.profileImage} />
              <View>
                <Text style={[s.greeting, { color: appliedColor }]}>{greeting}</Text>
                <Text style={[s.name, { color: appliedColor }]}>{name}</Text>
              </View>
            </View>
          )
        )}
      </View>

      <Text style={[s.title, { color: appliedColor }]}>{title}</Text>

      <View style={s.rightContainer}>

        {/* TIMER */}
        {isVisitActive && (
          <Pressable style={s.timerBox} onPress={onPressTime}>
            <Clock color={'#fff'} size={16} />
            <Text style={s.timerText}>{timerText}</Text>
          </Pressable>
        )}

        {/* CART */}
        {showCart && (
          <TouchableOpacity style={s.notificationButton} onPress={onShowCart}>
            <View>
              <ShoppingCart color={appliedColor} size={22} />
              {cartCount > 0 && (
                <View style={s.badge}>
                  <Text style={s.badgeText}>{cartCount}</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        )}

        {/* NOTIFICATION */}
        {showNotification && !showCart ? (
          <TouchableOpacity style={s.notificationButton} onPress={onNotification}>
            <Bell color={appliedColor} size={22} />
          </TouchableOpacity>
        ) : (
          <View style={{ width: 30 }} />
        )}

      </View>
    </View>
  );
};

const createStyles = (theme) => StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: height * 0.02,
    paddingBottom: height * 0.01,
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rightContainer: {
    flexDirection: "row",
    gap: 4
  },
  backButton: {
    padding: 10,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: theme.colors.border.gray
  },
  profileImage: {
    width: rw(48),
    height: rh(48),
    borderRadius: rw(48),
  },
  greeting: {
    marginLeft: 10,
    fontSize: rw(16),
    fontWeight: '600',
    color: theme.colors.text.black
  },
  name: {
    marginLeft: 10,
    fontSize: rw(12),
    color: theme.colors.text.black
  },
  title: {
    fontSize: rw(18),
    fontWeight: 'bold',
    color: theme.colors.text.black,
  },
  notificationButton: {
    padding: 8,
    borderWidth: 1,
    borderColor: theme.colors.border.gray,
    borderRadius: 24,
  },

  // TIMER
  timerBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "black",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 10
  },
  timerText: {
    color: "#fff",
    marginLeft: 6,
    fontSize: rw(12)
  },

  // CART BADGE
  badge: {
    position: "absolute",
    right: -6,
    top: -4,
    backgroundColor: "red",
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 4,
  },
  badgeText: {
    color: "white",
    fontSize: 10,
    fontWeight: "700",
  }
});

export default React.memo(Header);
