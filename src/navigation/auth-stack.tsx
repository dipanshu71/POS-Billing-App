import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../components/SplashScreen';
import Home from '../screen/app/home';
import Payment from '../screen/app/payment';
import BookingDetails from '../screen/app/booking-details';
import Header from '../components/Header';

export type AuthStackParamList = {
  SPLASH_SCREEN: undefined;
  HOME: undefined;
  PROFILE_SCREEN: undefined;
  LOGIN: undefined;
  PAYMENT: undefined;
  BOOKING_DETAILS: undefined;
  CONFIRM_OTP: {
    phoneNo: string;
    otpCode: any;
  };
};
const Stack = createNativeStackNavigator<AuthStackParamList>();
// function HomeHeader() {
//   return <Header />;
// }

export default function AuthStack() {
  return (
    <Stack.Navigator
      initialRouteName="SPLASH_SCREEN"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="SPLASH_SCREEN" component={SplashScreen} />
      <Stack.Screen
        name={'HOME'}
        component={Home}
        options={{
          headerShown: true,
          header: () => <Header />,
        }}
      />
      <Stack.Screen
        name={'PAYMENT'}
        component={Payment}
          options={{
          headerShown: true,
          header: () => <Header />,
        }}
      />
      <Stack.Screen
        name={'BOOKING_DETAILS'}
        component={BookingDetails}
          options={{
          headerShown: true,
          header: () => <Header />,
        }}
      />
    </Stack.Navigator>
  );
}
