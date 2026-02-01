import { View, Text, ScrollView, TouchableOpacity, Image, useWindowDimensions, TextInput, StatusBar, Platform } from "react-native";
import React from "react";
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

const HomeScreen = ({ navigation }: any) => {
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;
  const numColumns = isTablet ? 3 : 2; // Increased columns for tablet
  const gap = 16;
  const padding = isTablet ? 32 : 20;
  const availableWidth = width - (padding * 2) - (gap * (numColumns - 1));
  const cardWidth = availableWidth / numColumns;

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background }}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      {/* Premium Gradient Background */}
      <View style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 320,
        backgroundColor: COLORS.primary,
      }} />
      <View style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 320,
        backgroundColor: COLORS.secondary,
        opacity: 0.6,
        borderBottomLeftRadius: 50,
        borderBottomRightRadius: 50,
      }} />
      <View style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 320,
        backgroundColor: COLORS.primaryDark,
        opacity: 0.3,
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
      }} />

      <SafeAreaView edges={['top']} style={{ flex: 1 }}>
        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        >
          {/* Header Section */}
          <View style={{ paddingHorizontal: padding, paddingTop: 10, paddingBottom: 30 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <View>
                <Text style={{
                  color: 'rgba(255,255,255,0.8)',
                  fontSize: 14,
                  fontWeight: '600',
                  marginBottom: 4
                }}>
                  ยินดีต้อนรับ 👋
                </Text>
                <Text style={{
                  fontSize: isTablet ? 32 : 24,
                  fontWeight: '800',
                  color: '#fff',
                  letterSpacing: 0.5
                }}>
                  Chinabud Shop
                </Text>
              </View>
              <TouchableOpacity style={{
                backgroundColor: 'rgba(255,255,255,0.2)',
                padding: 10,
                borderRadius: 14,
                borderWidth: 1,
                borderColor: 'rgba(255,255,255,0.1)'
              }}>
                <Text style={{ fontSize: 24 }}>🔔</Text>
              </TouchableOpacity>
            </View>

            {/* Premium Glassmorphism Search Bar */}
            <View style={{
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              borderRadius: 24,
              paddingVertical: Platform.OS === 'ios' ? 18 : 10,
              paddingHorizontal: 20,
              flexDirection: 'row',
              alignItems: 'center',
              shadowColor: COLORS.primaryDark,
              shadowOffset: { width: 0, height: 8 },
              shadowOpacity: 0.15,
              shadowRadius: 16,
              elevation: 8,
              borderWidth: 1,
              borderColor: 'rgba(255, 255, 255, 0.8)',
            }}>
              <Text style={{ fontSize: 20, marginRight: 12 }}>🔍</Text>
              <TextInput
                placeholder="ค้นหาสินค้าที่ต้องการ..."
                placeholderTextColor="#94A3B8"
                style={{
                  flex: 1,
                  fontSize: 16,
                  color: COLORS.text,
                  fontWeight: '600'
                }}
              />
              <View style={{ width: 1, height: 24, backgroundColor: COLORS.gray, marginHorizontal: 14 }} />
              <TouchableOpacity style={{
                backgroundColor: `${COLORS.accent}20`,
                padding: 8,
                borderRadius: 10,
              }}>
                <Text style={{ fontSize: 18 }}>⚙️</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Body Content */}
          <View style={{ paddingHorizontal: padding }}>

            {/* Premium Stats with Enhanced Design */}
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 30,
              backgroundColor: COLORS.surface,
              padding: 24,
              borderRadius: 28,
              shadowColor: COLORS.primary,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.08,
              shadowRadius: 20,
              elevation: 4
            }}>
              {[
                { label: 'สินค้าทั้งหมด', count: products.length, icon: '📦', color: COLORS.primary },
                { label: 'ยอดนิยม', count: 'Hot', icon: '🔥', color: COLORS.danger },
                { label: 'เรทติ้งดี', count: '4.9', icon: '⭐', color: COLORS.accent },
              ].map((item, index) => (
                <View key={index} style={{ alignItems: 'center', flex: 1 }}>
                  <View style={{
                    width: 56,
                    height: 56,
                    borderRadius: 18,
                    backgroundColor: `${item.color}18`,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 10,
                    borderWidth: 2,
                    borderColor: `${item.color}30`,
                  }}>
                    <Text style={{ fontSize: 26 }}>{item.icon}</Text>
                  </View>
                  <Text style={{ fontSize: 18, fontWeight: '800', color: COLORS.text }}>{item.count}</Text>
                  <Text style={{ fontSize: 12, color: '#64748B', marginTop: 4, fontWeight: '500' }}>{item.label}</Text>
                </View>
              ))}
            </View>

            {/* Section Header */}
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 20,
            }}>
              <Text style={{
                fontSize: isTablet ? 22 : 18,
                fontWeight: '700',
                color: COLORS.text
              }}>
                สินค้าแนะนำ ✨
              </Text>
              <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ color: COLORS.primary, fontWeight: '600', fontSize: 14 }}>ดูทั้งหมด</Text>
                <Text style={{ color: COLORS.primary, fontSize: 14, marginLeft: 4 }}>{'>'}</Text>
              </TouchableOpacity>
            </View>

            {/* Product Grid */}
            <View style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: gap,
            }}>
              {products.map((p) => (
                <TouchableOpacity
                  key={p.id}
                  onPress={() => navigation.navigate("Detail", { product: p })}
                  activeOpacity={0.95}
                  style={{
                    width: cardWidth,
                    backgroundColor: COLORS.surface,
                    borderRadius: 24,
                    marginBottom: 6,
                    shadowColor: COLORS.primary,
                    shadowOffset: { width: 0, height: 12 },
                    shadowOpacity: 0.1,
                    shadowRadius: 28,
                    elevation: 5,
                    borderWidth: 1,
                    borderColor: 'rgba(13, 148, 136, 0.08)',
                  }}
                >
                  <View style={{ position: 'relative' }}>
                    <Image
                      source={{ uri: p.image }}
                      style={{
                        width: '100%',
                        height: isTablet ? 200 : 180,
                        borderTopLeftRadius: 24,
                        borderTopRightRadius: 24,
                      }}
                      resizeMode="cover"
                    />
                    <View
                      style={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        backgroundColor: 'rgba(255,255,255,0.98)',
                        paddingHorizontal: 12,
                        paddingVertical: 6,
                        borderRadius: 14,
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 4,
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 4 },
                        shadowOpacity: 0.15,
                        shadowRadius: 8,
                        elevation: 3,
                      }}
                    >
                      <Text style={{ fontSize: 14 }}>⭐</Text>
                      <Text style={{ color: COLORS.accent, fontSize: 13, fontWeight: '800' }}>
                        4.8
                      </Text>
                    </View>
                  </View>

                  <View style={{ padding: 16 }}>
                    <Text
                      style={{
                        fontSize: 17,
                        fontWeight: '800',
                        color: COLORS.text,
                        marginBottom: 6,
                      }}
                      numberOfLines={1}
                    >
                      {p.name}
                    </Text>
                    <Text
                      style={{
                        fontSize: 13,
                        color: '#64748B',
                        marginBottom: 14,
                        lineHeight: 18,
                      }}
                      numberOfLines={2}
                    >
                      {p.description}
                    </Text>

                    <View style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}>
                      <Text style={{
                        fontSize: 20,
                        fontWeight: '900',
                        color: COLORS.primary
                      }}>
                        ฿{p.price?.toLocaleString() || '0'}
                      </Text>
                      <View
                        style={{
                          backgroundColor: COLORS.primary,
                          width: 36,
                          height: 36,
                          borderRadius: 18,
                          alignItems: 'center',
                          justifyContent: 'center',
                          shadowColor: COLORS.primary,
                          shadowOffset: { width: 0, height: 4 },
                          shadowOpacity: 0.3,
                          shadowRadius: 8,
                          elevation: 3,
                        }}
                      >
                        <Text style={{ color: '#fff', fontSize: 22, marginTop: -2, fontWeight: 'bold' }}>+</Text>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default HomeScreen;
