import React, { useMemo } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, History  } from 'lucide-react-native';
import { SCREEN } from '../../navigation/screen-name';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import { getScreenTitle } from '../../theme/screenTitle';

const Header = () => {
  const navigation = useNavigation<any>();
  const route: any = useRoute<any>();
  const insets = useSafeAreaInsets();
  const title = getScreenTitle(route.name);
  const isDarkMode = useSelector((state: RootState) => state.theme.isDarkMode);

  const theme = useMemo(
    () => ({
      headerBg: isDarkMode ? '#253960' : '#065084',
      textPrimary: '#FFFFFF',
      iconBg: isDarkMode ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.25)',
      icon: '#FFFFFF',
    }),
    [isDarkMode],
  );

  const goToBooking = () => navigation.navigate(SCREEN.BOOKING_DETAILS);

  const showLeft = route.name !== 'HOME';
  const showRight = route.name !== 'PAYMENT' && route.name !== 'BOOKING_DETAILS';


  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, backgroundColor: theme.headerBg },
      ]}
    >
      {/* LEFT */}
      {showLeft ? (
        <View style={styles.sideBox}>
          <TouchableOpacity
            style={[styles.iconButton, { backgroundColor: theme.iconBg }]}
            onPress={navigation.goBack}
            activeOpacity={0.7}
          >
            <ArrowLeft size={22} color={theme.icon} />
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.sideBox} />
      )}

      {/* CENTER */}
      <View style={styles.centerBox}>
        <Text style={[styles.title, { color: theme.textPrimary }]} numberOfLines={1}>
          {title}
        </Text>
      </View>

      {/* RIGHT */}
      {showRight ? (
        <View style={styles.sideBox}>
          <TouchableOpacity onPress={goToBooking} style={styles.textButton}>
            {/* <Text style={styles.textButtonLabel}>Customers</Text> */}
            <History size={22} color={theme.icon} />
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.sideBox} />
      )}
    </View>
  );
};

export default React.memo(Header);

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingBottom: 12,
    elevation: 4,
  },
  sideBox: {
    // width: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textButton: {
 backgroundColor: 'rgba(255,255,255,0.22)',
  flexDirection: 'row',
  paddingVertical: 8,
  paddingHorizontal: 12,
  borderRadius: 8,
  minWidth: 40,
  alignItems: 'center',
  justifyContent:'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    textTransform: 'capitalize',
    textAlign: 'center',
  },
  textButtonLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFF',
  },
});
