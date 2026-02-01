import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  useWindowDimensions,
  Platform
} from "react-native";
import React, { useState } from "react";
import { products } from "../data/product";
import { SafeAreaView } from "react-native-safe-area-context";

// Chinabud Premium Theme Colors - Luxurious Teal & Gold Accent
const COLORS = {
  primary: "#0D9488", // Deep Teal 600
  primaryDark: "#0F766E", // Teal 700
  secondary: "#14B8A6", // Bright Teal 500
  accent: "#F59E0B", // Warm Gold 500
  accentLight: "#FCD34D", // Gold 300
  background: "#F0FDFA", // Teal 50
  surface: "#FFFFFF",
  text: "#134E4A", // Teal 900
  textLight: "#5EEAD4", // Teal 300
  textMedium: "#2DD4BF", // Teal 400
  success: "#10B981", // Emerald 500
  danger: "#EF4444", // Red 500
  gray: "#E0F2FE", // Sky 100
};

const ShoppingCart = () => {
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;
  const [promoCode, setPromoCode] = useState("");

  const cartItems = products.slice(0, 3);
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price || 0), 0);
  const discount = 0;
  const total = subtotal - discount;

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background }}>
      <SafeAreaView edges={['top']} style={{ flex: 1 }}>
        {/* Premium Header */}
        <View
          style={{
            paddingTop: 10,
            paddingBottom: 20,
            paddingHorizontal: isTablet ? 32 : 20,
            alignItems: 'center',
            borderBottomWidth: 0,
            backgroundColor: COLORS.surface,
            shadowColor: COLORS.primary,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.08,
            shadowRadius: 12,
            elevation: 4,
          }}
        >
          <Text
            style={{
              fontSize: isTablet ? 26 : 22,
              fontWeight: "800",
              color: COLORS.text,
              textAlign: "center",
            }}
          >
            🛒 ตะกร้าสินค้า
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: '#64748B',
              textAlign: "center",
              marginTop: 6,
              fontWeight: '500',
            }}
          >
            {cartItems.length} รายการ
          </Text>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingHorizontal: isTablet ? 32 : 16,
            paddingTop: 20,
            paddingBottom: 150, // Space for bottom sheet
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Promo Code Section */}
          <View
            style={{
              backgroundColor: COLORS.surface,
              borderRadius: 20,
              padding: 20,
              marginBottom: 20,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 8,
              elevation: 2,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
              <Text style={{ fontSize: 20, marginRight: 8 }}>🎁</Text>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  color: COLORS.text,
                }}
              >
                มีโค้ดส่วนลด?
              </Text>
            </View>
            <View style={{ flexDirection: "row", gap: 12 }}>
              <TextInput
                value={promoCode}
                onChangeText={setPromoCode}
                style={{
                  flex: 1,
                  borderWidth: 1,
                  borderColor: COLORS.gray,
                  borderRadius: 14,
                  paddingHorizontal: 16,
                  paddingVertical: 12, // Reduced padding
                  fontSize: 16,
                  backgroundColor: "#F8FAFC",
                  color: COLORS.text
                }}
                placeholder="กรอกโค้ดส่วนลด..."
                placeholderTextColor={COLORS.textLight}
              />
              <TouchableOpacity
                onPress={() => alert("ใช้โค้ดสำเร็จ!")}
                style={{
                  backgroundColor: COLORS.primary,
                  paddingHorizontal: 20,
                  borderRadius: 14,
                  justifyContent: "center",
                }}
              >
                <Text style={{ color: "#fff", fontWeight: "700", fontSize: 14 }}>
                  ใช้โค้ด
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Cart Items */}
          {cartItems.map((p, index) => (
            <View
              key={p.id}
              style={{
                backgroundColor: COLORS.surface,
                borderRadius: 24,
                marginBottom: 16,
                padding: 16,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.05,
                shadowRadius: 10,
                elevation: 2,
                flexDirection: "row",
              }}
            >
              <Image
                source={{ uri: p.image }}
                style={{
                  width: isTablet ? 120 : 90,
                  height: isTablet ? 120 : 90,
                  borderRadius: 16,
                  backgroundColor: "#f1f5f9",
                }}
                resizeMode="cover"
              />
              <View style={{ flex: 1, marginLeft: 16, justifyContent: "space-between" }}>
                <View>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Text
                      style={{
                        fontSize: isTablet ? 18 : 16,
                        fontWeight: "600",
                        color: COLORS.text,
                        flex: 1,
                        marginRight: 8
                      }}
                      numberOfLines={2}
                    >
                      {p.name}
                    </Text>
                    {/* Delete Button */}
                    <TouchableOpacity
                      style={{
                        padding: 4
                      }}
                    >
                      <Text style={{ fontSize: 20 }}>🗑️</Text>
                    </TouchableOpacity>
                  </View>
                  <Text style={{ color: COLORS.textLight, fontSize: 13, marginTop: 4 }}>
                    {p.category || "ทั่วไป"}
                  </Text>
                </View>

                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 12,
                  }}
                >
                  <Text
                    style={{
                      fontSize: isTablet ? 20 : 18,
                      fontWeight: "700",
                      color: COLORS.primary,
                    }}
                  >
                    ฿{(p.price || 0).toLocaleString()}
                  </Text>

                  {/* Quantity Controls */}
                  <View style={{ flexDirection: "row", alignItems: "center", backgroundColor: '#F1F5F9', borderRadius: 12, padding: 4 }}>
                    <TouchableOpacity
                      style={{
                        width: 28,
                        height: 28,
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: '#fff',
                        borderRadius: 8,
                        shadowColor: '#000',
                        shadowOpacity: 0.05,
                        shadowRadius: 2,
                        elevation: 1
                      }}
                    >
                      <Text style={{ fontSize: 16, color: COLORS.text, fontWeight: 'bold' }}>-</Text>
                    </TouchableOpacity>

                    <Text
                      style={{
                        marginHorizontal: 12,
                        fontSize: 16,
                        fontWeight: "600",
                        color: COLORS.text,
                      }}
                    >
                      1
                    </Text>

                    <TouchableOpacity
                      style={{
                        width: 28,
                        height: 28,
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: COLORS.primary,
                        borderRadius: 8,
                      }}
                    >
                      <Text style={{ fontSize: 16, color: '#fff', fontWeight: 'bold' }}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Bottom Summary */}
        <View
          style={{
            position: "absolute",
            bottom: 60 + 20, // Tab bar height approx + padding
            left: 20,
            right: 20,
            backgroundColor: COLORS.surface,
            borderRadius: 24,
            padding: 20,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.1,
            shadowRadius: 20,
            elevation: 10,
          }}
        >
          {/* Price Summary */}
          <View style={{ marginBottom: 16 }}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginBottom: 8,
              }}
            >
              <Text style={{ color: COLORS.textLight, fontSize: 14 }}>
                ยอดรวมสินค้า
              </Text>
              <Text style={{ color: COLORS.text, fontSize: 16, fontWeight: "600" }}>
                ฿{subtotal.toLocaleString()}
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center", // Align items center for better alignment
                marginTop: 4
              }}
            >
              <Text style={{ color: COLORS.text, fontSize: 16, fontWeight: "700" }}>
                ยอดชำระทั้งหมด
              </Text>
              <Text
                style={{
                  color: COLORS.primary,
                  fontSize: 20,
                  fontWeight: "800",
                }}
              >
                ฿{total.toLocaleString()}
              </Text>
            </View>
          </View>

          {/* Checkout Button */}
          <TouchableOpacity
            style={{
              backgroundColor: COLORS.primary,
              paddingVertical: 16,
              borderRadius: 16,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              shadowColor: COLORS.primary,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 4,
            }}
            activeOpacity={0.9}
          >
            <Text
              style={{
                color: "#fff",
                fontSize: 16,
                fontWeight: "700",
              }}
            >
              ดำเนินการชำระเงิน
            </Text>
            <Text style={{ marginLeft: 8, fontSize: 18, color: '#fff', fontWeight: 'bold' }}>→</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default ShoppingCart;
