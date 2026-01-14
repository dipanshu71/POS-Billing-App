import { StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider } from 'react-redux';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { MenuProvider } from 'react-native-popup-menu';
import { PersistGate } from 'redux-persist/integration/react';
import Toast from 'react-native-toast-message';
import { persistor, store } from './src/redux/store';
import { toastConfig } from './src/services/lib/toast';
import RootNavigator from './src/navigation/RootNavigator';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 3,
      refetchOnWindowFocus: true,
      staleTime: 1000 * 60,
    },
  },
});

const App = () => {
  const isDarkModa = useColorScheme() === 'dark';
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <QueryClientProvider client={queryClient}>
          <MenuProvider>
            <StatusBar
              translucent
              barStyle={isDarkModa ? 'light-content' : 'dark-content'}
            />
            <SafeAreaProvider>
              <SafeAreaView style={{ flex: 1, backgroundColor: 'transparent' }}>
                <RootNavigator />
                <Toast config={toastConfig} />
              </SafeAreaView>
            </SafeAreaProvider>
          </MenuProvider>
        </QueryClientProvider>
      </PersistGate>
    </Provider>
  )
}

export default App

const styles = StyleSheet.create({})