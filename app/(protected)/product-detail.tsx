import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Drawer from "expo-router/drawer";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const PRODUCT_IMAGE =
  "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=800&auto=format&fit=crop";

export default function ProductDetailScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/** Oculta el header por defecto del Drawer */}
      <Drawer.Screen options={{ headerShown: false }} />

      {/** 1. BARRA DE NAVEGACIÓN SUPERIOR (HEADER) */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.replace("/(protected)/dashboard" as any)}
        >
          <Ionicons name="arrow-back-outline" size={26} color="#111827" />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Text style={styles.categorySubtitle}>Periféricos Gaming</Text>
          <Text style={styles.brandTitle}>ShopEase</Text>
        </View>

        {/** Espaciador invisible para centrar el título con space-between */}
        <View style={{ width: 40 }} />
      </View>

      {/** 2. CONTENIDO DESPLAZABLE */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/** 3. TARJETA DE PRODUCTO E IMAGEN */}
        <View style={styles.imageCard}>
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: PRODUCT_IMAGE }}
              style={styles.productImage}
            />

            {/** 4. ELEMENTOS FLOTANTES (ABSOLUTE POSITIONING) */}
            <View style={styles.floatingOverlay}>
              {/** Esquina superior izquierda: descuento y oficial */}
              <View style={styles.leftBadges}>
                <View style={styles.discountBadge}>
                  <Ionicons name="flash-outline" size={14} color="#FFF" />
                  <Text style={styles.discountText}>-22% OFF</Text>
                </View>

                <View style={styles.officialBadge}>
                  <MaterialCommunityIcons
                    name="check-decagram-outline"
                    size={16}
                    color="#005C3A"
                  />
                  <Text style={styles.officialText}>Oficial</Text>
                </View>
              </View>

              {/** Esquina superior derecha: botón circular compartir */}
              <TouchableOpacity style={styles.shareButton}>
                <Ionicons
                  name="share-social-outline"
                  size={20}
                  color="#374151"
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/** BADGES DE STOCK Y ENVÍO */}
        <View style={styles.statusBadgesContainer}>
          <View style={styles.stockBadge}>
            <View style={styles.stockDot} />
            <Text style={styles.stockText}>En Stock (18 disponibles)</Text>
          </View>

          <View style={styles.shippingBadge}>
            <MaterialCommunityIcons
              name="moped-outline"
              size={16}
              color="#1E40AF"
              style={{ marginRight: 6 }}
            />
            <Text style={styles.shippingText}>Envío Motorizado Hoy</Text>
          </View>
        </View>

        {/** 5. SECCIÓN DE TÍTULOS Y PRECIOS */}
        <Text style={styles.productTitle}>
          Teclado Mecánico RGB Pro Inalámbrico
        </Text>

        <View style={styles.priceCard}>
          <Text style={styles.currentPrice}>$85.50</Text>
          <Text style={styles.originalPrice}>$110.00</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#F9FAFB",
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "flex-start",
  },
  headerCenter: {
    alignItems: "center",
  },
  categorySubtitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#4B5563",
  },
  brandTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#005C3A",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 32,
  },
  imageCard: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  imageContainer: {
    width: "100%",
    height: 320,
    borderRadius: 16,
    overflow: "hidden",
    position: "relative",
    backgroundColor: "#E5E7EB",
  },
  productImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  floatingOverlay: {
    position: "absolute",
    top: 12,
    left: 12,
    right: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  leftBadges: {
    gap: 8,
  },
  discountBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#48A868",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  discountText: {
    color: "#FFF",
    fontSize: 13,
    fontWeight: "bold",
  },
  officialBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
    alignSelf: "flex-start",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  officialText: {
    color: "#005C3A",
    fontSize: 13,
    fontWeight: "600",
  },
  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  statusBadgesContainer: {
    alignItems: "flex-start",
    gap: 8,
    marginBottom: 16,
  },
  stockBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#D1FAE5",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  stockDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#006C47",
    marginRight: 8,
  },
  stockText: {
    color: "#006C47",
    fontSize: 13,
    fontWeight: "600",
  },
  shippingBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#DBEAFE",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  shippingText: {
    color: "#1E40AF",
    fontSize: 13,
    fontWeight: "600",
  },
  productTitle: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#111827",
    lineHeight: 34,
    marginBottom: 18,
  },
  priceCard: {
    flexDirection: "row",
    alignItems: "baseline",
    backgroundColor: "#FFF",
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 18,
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  currentPrice: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#006C47",
  },
  originalPrice: {
    fontSize: 18,
    color: "#6B7280",
    textDecorationLine: "line-through",
  },
});