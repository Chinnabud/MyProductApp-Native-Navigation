import { View, Text, ScrollView, Image, TouchableOpacity, useWindowDimensions } from 'react-native'
import React from 'react'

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

const DetailScreen = ({ route, navigation }: any) => {
  const { product } = route.params;
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background }}>
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Product Image */}
        <View style={{ position: 'relative' }}>
          <Image
            source={{ uri: product.image }}
            style={{
              width: '100%',
              height: isTablet ? 450 : 350,
            }}
            resizeMode="cover"
          />
          {/* Gradient Overlay */}
          <View
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 100,
              backgroundColor: 'transparent',
            }}
          />

          {/* Category Badge */}
          <View
            style={{
              position: 'absolute',
              top: 20,
              right: 20,
              backgroundColor: COLORS.primary,
              paddingHorizontal: 16,
              paddingVertical: 8,
              borderRadius: 20,
            }}
          >
            <Text style={{ color: '#fff', fontWeight: '600', fontSize: 14 }}>
              {product.category || 'สินค้า'}
            </Text>
          </View>

          {/* Favorite Button */}
          <TouchableOpacity
            style={{
              position: 'absolute',
              top: 20,
              left: 20,
              backgroundColor: 'rgba(255,255,255,0.9)',
              width: 44,
              height: 44,
              borderRadius: 22,
              alignItems: 'center',
              justifyContent: 'center',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
            }}
          >
            <Text style={{ fontSize: 22 }}>🤍</Text>
          </TouchableOpacity>
        </View>

        {/* Product Info */}
        <View
          style={{
            backgroundColor: COLORS.surface,
            marginTop: -30,
            borderTopLeftRadius: 30,
            borderTopRightRadius: 30,
            paddingHorizontal: isTablet ? 32 : 20,
            paddingTop: 30,
            paddingBottom: 120,
          }}
        >
          {/* Name & Rating */}
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: 16,
          }}>
            <Text
              style={{
                fontSize: isTablet ? 32 : 26,
                fontWeight: 'bold',
                color: COLORS.text,
                flex: 1,
                marginRight: 16,
              }}
            >
              {product.name}
            </Text>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: '#fef3c7',
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 12,
            }}>
              <Text style={{ fontSize: 16 }}>⭐</Text>
              <Text style={{ fontSize: 16, fontWeight: '700', color: '#b45309', marginLeft: 4 }}>
                4.8
              </Text>
            </View>
          </View>

          {/* Price */}
          <View style={{
            flexDirection: 'row',
            alignItems: 'baseline',
            marginBottom: 24,
          }}>
            <Text
              style={{
                fontSize: isTablet ? 36 : 30,
                fontWeight: 'bold',
                color: COLORS.primary,
              }}
            >
              ฿{product.price?.toLocaleString() || '0'}
            </Text>
            <Text
              style={{
                fontSize: 16,
                color: COLORS.textLight,
                marginLeft: 8,
                textDecorationLine: 'line-through',
              }}
            >
              ฿{((product.price || 0) * 1.2).toLocaleString()}
            </Text>
            <View
              style={{
                backgroundColor: '#dcfce7',
                paddingHorizontal: 10,
                paddingVertical: 4,
                borderRadius: 8,
                marginLeft: 12,
              }}
            >
              <Text style={{ color: '#16a34a', fontWeight: '600', fontSize: 13 }}>
                ลด 20%
              </Text>
            </View>
          </View>

          {/* Divider */}
          <View style={{ height: 1, backgroundColor: '#e2e8f0', marginBottom: 24 }} />

          {/* Description Section */}
          <View style={{ marginBottom: 24 }}>
            <Text style={{
              fontSize: 18,
              fontWeight: '700',
              color: COLORS.text,
              marginBottom: 12,
            }}>
              📋 รายละเอียดสินค้า
            </Text>
            <Text style={{
              fontSize: 16,
              color: COLORS.textLight,
              lineHeight: 24,
            }}>
              {product.description || 'ไม่มีคำอธิบายเพิ่มเติม'}
            </Text>
          </View>

          {/* Features Section */}
          <View style={{ marginBottom: 24 }}>
            <Text style={{
              fontSize: 18,
              fontWeight: '700',
              color: COLORS.text,
              marginBottom: 12,
            }}>
              ✨ ฟีเจอร์พิเศษ
            </Text>
            <View
              style={{
                backgroundColor: '#f8fafc',
                borderRadius: 16,
                padding: 16,
              }}
            >
              <Text style={{
                fontSize: 15,
                color: COLORS.text,
                lineHeight: 24,
              }}>
                {product.features || '• คุณภาพสูง\n• รับประกันสินค้า\n• จัดส่งฟรี'}
              </Text>
            </View>
          </View>

          {/* Info Cards */}
          <View style={{
            flexDirection: 'row',
            gap: 12,
            marginBottom: 16,
          }}>
            <View style={{
              flex: 1,
              backgroundColor: '#eff6ff',
              padding: 16,
              borderRadius: 16,
              alignItems: 'center',
            }}>
              <Text style={{ fontSize: 24, marginBottom: 8 }}>🚚</Text>
              <Text style={{ color: COLORS.primary, fontWeight: '600', fontSize: 14 }}>
                จัดส่งฟรี
              </Text>
            </View>
            <View style={{
              flex: 1,
              backgroundColor: '#f0fdf4',
              padding: 16,
              borderRadius: 16,
              alignItems: 'center',
            }}>
              <Text style={{ fontSize: 24, marginBottom: 8 }}>✅</Text>
              <Text style={{ color: COLORS.success, fontWeight: '600', fontSize: 14 }}>
                มีสินค้า
              </Text>
            </View>
            <View style={{
              flex: 1,
              backgroundColor: '#fefce8',
              padding: 16,
              borderRadius: 16,
              alignItems: 'center',
            }}>
              <Text style={{ fontSize: 24, marginBottom: 8 }}>🛡️</Text>
              <Text style={{ color: '#ca8a04', fontWeight: '600', fontSize: 14 }}>
                รับประกัน
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: COLORS.surface,
          paddingHorizontal: isTablet ? 32 : 20,
          paddingTop: 16,
          paddingBottom: 28,
          flexDirection: 'row',
          gap: 12,
          borderTopWidth: 1,
          borderTopColor: '#f1f5f9',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.08,
          shadowRadius: 12,
          elevation: 10,
        }}
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{
            borderWidth: 2,
            borderColor: COLORS.primary,
            paddingVertical: 16,
            paddingHorizontal: 24,
            borderRadius: 16,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={{ color: COLORS.primary, fontWeight: '700', fontSize: 16 }}>
            ← กลับ
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => alert('เพิ่มลงตะกร้าเรียบร้อย! 🎉')}
          style={{
            flex: 1,
            backgroundColor: COLORS.primary,
            paddingVertical: 16,
            borderRadius: 16,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            shadowColor: COLORS.primary,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 6,
          }}
          activeOpacity={0.9}
        >
          <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 17 }}>
            เพิ่มลงตะกร้า
          </Text>
          <Text style={{ marginLeft: 8, fontSize: 18 }}>🛒</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default DetailScreen
