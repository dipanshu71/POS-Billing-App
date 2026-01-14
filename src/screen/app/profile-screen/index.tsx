import { View, Text, StyleSheet } from 'react-native';

 function ProfileScreen() {
  return (
    <View style={styles.mainView}>
      <Text>ProfileScreen</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ProfileScreen;
