import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useBookings } from '../context/BookingsContext';
import { colors, radius, space } from '../theme';
import { useFavorites } from '../context/FavoritesContext';

export default function ProfileScreen() {
  const { ids } = useFavorites();
  const { bookings } = useBookings();

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>🏸</Text>
      </View>

      <Text style={styles.title}>Xin chào lông thủ!</Text>
      <Text style={styles.sub}>Badminton Player</Text>

      <View style={styles.profileCard}>
        <Text style={styles.label}>Vợt đang sử dụng</Text>
        <Text style={styles.value}>Yonex Astrox 100ZZ</Text>
      </View>

      <View style={styles.profileCard}>
        <Text style={styles.label}>Phong cách thi đấu</Text>
        <Text style={styles.value}>Tấn công tốc độ</Text>
      </View>

      <View style={styles.profileCard}>
        <Text style={styles.label}>Cửa hàng yêu thích</Text>
        <Text style={styles.value}>{ids.length} cửa hàng</Text>
      </View>

      <Text style={styles.bookingTitle}>Lịch đan cước</Text>
      {bookings.length === 0 && <Text style={styles.empty}>Chưa có lịch đan cước nào.</Text>}
      {bookings.map((b) => (
        <View key={b.id} style={styles.card}>
          <Text style={styles.name}>{b.cafe.name}</Text>
          <Text style={styles.meta}>
            {new Date(b.when).toLocaleString('vi-VN')} · {b.guests} vợt
          </Text>
          <Text style={styles.meta}>{b.name} · {b.phone}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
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

  profileCard: {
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

  bookingTitle: { fontSize: 24, fontWeight: '700', color: colors.heading, marginTop: space.md, marginBottom: space.md },
  empty: { color: colors.mutedOnBg },
  card: { padding: space.md, borderRadius: radius.card, backgroundColor: colors.card, gap: 2, marginBottom: space.md },
  name: { fontSize: 18, fontWeight: '600', color: colors.ink },
  meta: { color: colors.mute },
});
