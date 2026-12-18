import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFavorites } from '../context/FavoritesContext';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';

type DetailProps = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route, navigation }: DetailProps) {
  const { cafe } = route.params;
  const { isFavorite, toggle } = useFavorites();
  const liked = isFavorite(cafe.id);

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={styles.container}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>🏸</Text>
      </View>

      <Text style={styles.name}>{cafe.name}</Text>
      <Text style={styles.address}>{cafe.address}</Text>
      <Text style={styles.meta}>★ {cafe.rating} · {cafe.ratingCounts.reduce((sum, count) => sum + count, 0)} lượt đánh giá</Text>

      <Text style={styles.price}>{cafe.price}</Text>
      <Text style={styles.address}>Dữ liệu cửa hàng minh họa</Text>

      <Text style={styles.heading}>Thông tin cửa hàng</Text>
      <Text style={styles.desc}>{cafe.desc}</Text>

      <Text style={styles.heading}>Sản phẩm và dịch vụ</Text>

      <View style={styles.tags}>
        {cafe.tags.map((t) => (
          <View key={t} style={styles.tag}>
            <Text style={styles.tagText}>{t}</Text>
          </View>
        ))}
      </View>

      <Pressable style={styles.btn} onPress={() => navigation.navigate('Booking', { cafe })}>
        <Text style={styles.btnText}>Đặt lịch đan cước</Text>
      </Pressable>

      <Pressable
        style={[styles.btn, styles.btnGhost, liked && styles.btnLiked]}
        onPress={() => toggle(cafe.id)}
      >
        <Text style={[styles.btnText, !liked && styles.btnGhostText]}>
          {liked ? '♥ Bỏ yêu thích' : '♡ Thêm vào yêu thích'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: space.lg,
    gap: space.sm,
  },

  avatar: {
    height: 160,
    borderRadius: radius.card,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.md,
  },

  avatarText: {
    fontSize: 72,
  },

  name: {
    fontSize: 30,
    fontWeight: '700',
    color: colors.heading,
  },

  address: {
    fontSize: 16,
    color: colors.mutedOnBg,
  },

  meta: {
    fontSize: 16,
    color: '#FFD166',
    fontWeight: '600',
  },

  price: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.heading,
    marginVertical: space.sm,
  },

  heading: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.onBg,
    marginTop: space.md,
  },

  desc: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.mutedOnBg,
  },

  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.sm,
    marginTop: space.sm,
  },

  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.brand,
  },

  tagText: {
    color: colors.onBg,
    fontWeight: '600',
  },

  btn: {
    marginTop: space.lg,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.brand,
    alignItems: 'center',
  },

  btnLiked: {
    backgroundColor: colors.accent,
  },

  btnGhost: { marginTop: space.sm, backgroundColor: '#e8f1ff' },
  btnGhostText: { color: colors.brand },

  btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
