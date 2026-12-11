import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';
import { useFavorites } from '../context/FavoritesContext';

export default function ProfileScreen() {
  const { ids } = useFavorites();

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>🏸</Text>
      </View>

      <Text style={styles.title}>Xin chào lông thủ!</Text>
      <Text style={styles.sub}>Badminton Player</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Vợt đang sử dụng</Text>
        <Text style={styles.value}>Yonex Astrox 100ZZ</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Phong cách thi đấu</Text>
        <Text style={styles.value}>Tấn công tốc độ</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Cước yêu thích</Text>
        <Text style={styles.value}>{ids.length} loại cước</Text>
      </View>

      <Text style={styles.note}>
        Lịch đan cước sẽ được bổ sung trong bài sau.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: space.lg,
    backgroundColor: colors.bg,
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.brand,
    marginTop: space.lg,
  },

  avatarText: {
    fontSize: 48,
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.heading,
    textAlign: 'center',
    marginTop: space.md,
  },

  sub: {
    color: colors.mutedOnBg,
    textAlign: 'center',
    marginBottom: space.lg,
  },

  card: {
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.brand,
    marginBottom: space.md,
  },

  label: {
    color: colors.mutedOnBg,
    fontSize: 14,
  },

  value: {
    color: colors.onBg,
    fontSize: 18,
    fontWeight: '600',
    marginTop: 6,
  },

  note: {
    color: colors.mutedOnBg,
    textAlign: 'center',
    marginTop: space.md,
  },
});
