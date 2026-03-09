import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style= {[styles.box, {backgroundColor:"pink"}]}> </View>
      <View style= {[styles.box, {backgroundColor:"purple"}]}> </View>
      <View style= {[styles.box, {backgroundColor:"black"}]}> </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    paddingHorizontal: 20
 },
  box: {
    width: 80,
    height: 80
  }
});
