import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import AuthStack from './auth-stack';
import { navigationRef } from '../utils/navigationRef';
import useInfo from '../hooks/useInfo';


const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const auth  = useInfo();
  console.log('auth ', auth);
  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator
        // initialRouteName={auth.isLoggedIn ? 'APP_STACK' : 'AUTH_STACK'}
        initialRouteName={'AUTH_STACK'}
        screenOptions={{
          contentStyle: { backgroundColor: "#F5F7FA" },
          headerShown: false,
        }}
      >

        <Stack.Screen name="AUTH_STACK" component={AuthStack} />
        {/* <Stack.Screen name="APP_STACK" component={AppStack} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
