import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../screen/app/home';
import ProfileScreen from '../screen/app/profile-screen';
import Payment from '../screen/app/payment';
import BookingDetails from '../screen/app/booking-details';
// import Header from '../components/Header';

const Stack = createNativeStackNavigator();

// function HomeHeader() {
//   return <Header />;
// }

export default function AppStack() {
  return (
    <>
      <Stack.Navigator
        initialRouteName="HOME"
      // screenOption={{ headerShown: false }}
      >
        <Stack.Screen
          name="HOME"
          component={Home}
        // options={{ header: HomeHeader }}
        />
        <Stack.Screen
          name="PROFILE_SCREEN"
          component={ProfileScreen}
        // options={{ header: HomeHeader }}
        />
        <Stack.Screen
          name="PAYMENT"
          component={Payment}
          options={{ headerTitle: 'Payment' }}
        />
        <Stack.Screen
          name="BOOKING_DETAILS"
          component={BookingDetails}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </>
  );
}
