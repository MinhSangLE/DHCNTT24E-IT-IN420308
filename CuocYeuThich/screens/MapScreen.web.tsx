import { StyleSheet, Text, View } from 'react-native';
import { colors, space } from '../theme';

export default function MapScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Mở ứng dụng bằng Expo Go trên điện thoại để xem bản đồ.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: space.md, backgroundColor: colors.bg },
  text: { color: colors.onBg, textAlign: 'center' },
});
