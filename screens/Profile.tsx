import { View, Text, Image, TouchableOpacity, ScrollView, useWindowDimensions } from "react-native";
import React from "react";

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

const Profile = () => {
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  const menuItems = [
    { icon: "📦", label: "คำสั่งซื้อของฉัน", badge: 2 },
    { icon: "💳", label: "วิธีการชำระเงิน", badge: null },
    { icon: "📍", label: "ที่อยู่จัดส่ง", badge: null },
    { icon: "🔔", label: "การแจ้งเตือน", badge: 5 },
    { icon: "⚙️", label: "ตั้งค่า", badge: null },
    { icon: "❓", label: "ช่วยเหลือ", badge: null },
  ];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: COLORS.background }}
      showsVerticalScrollIndicator={false}
    >
      {/* Premium Gradient Header Section */}
      <View
        style={{
          paddingTop: 60,
          paddingBottom: 80,
          paddingHorizontal: isTablet ? 32 : 20,
          borderBottomLeftRadius: 40,
          borderBottomRightRadius: 40,
          backgroundColor: COLORS.primary,
        }}
      >
        {/* Gradient Overlay */}
        <View style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: COLORS.secondary,
          opacity: 0.4,
          borderBottomLeftRadius: 40,
          borderBottomRightRadius: 40,
        }} />
        <Text
          style={{
            fontSize: isTablet ? 28 : 24,
            fontWeight: "bold",
            color: "#fff",
            textAlign: "center",
            position: 'relative',
          }}
        >
          โปรไฟล์ของฉัน
        </Text>
      </View>

      {/* Profile Card */}
      <View
        style={{
          marginTop: -50,
          marginHorizontal: isTablet ? 32 : 16,
          backgroundColor: COLORS.surface,
          borderRadius: 24,
          padding: 24,
          alignItems: "center",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.1,
          shadowRadius: 16,
          elevation: 8,
        }}
      >
        <View style={{ position: "relative" }}>
          <Image
            style={{
              width: isTablet ? 140 : 110,
              height: isTablet ? 140 : 110,
              borderRadius: isTablet ? 70 : 55,
              borderWidth: 4,
              borderColor: COLORS.primary,
            }}
            source={{
              uri: "https://static.vecteezy.com/system/resources/thumbnails/019/879/186/small/user-icon-on-transparent-background-free-png.png",
            }}
          />
          <TouchableOpacity
            style={{
              position: "absolute",
              bottom: 0,
              right: 0,
              backgroundColor: COLORS.primary,
              width: 36,
              height: 36,
              borderRadius: 18,
              alignItems: "center",
              justifyContent: "center",
              borderWidth: 3,
              borderColor: COLORS.surface,
            }}
          >
            <Text style={{ fontSize: 16 }}>📷</Text>
          </TouchableOpacity>
        </View>

        <Text
          style={{
            fontSize: isTablet ? 28 : 24,
            fontWeight: "bold",
            color: COLORS.text,
            marginTop: 16,
          }}
        >
          Chinabud User
        </Text>
        <Text
          style={{
            fontSize: 16,
            color: COLORS.textLight,
            marginTop: 4,
          }}
        >
          สมาชิก Chinabud Shop ⭐
        </Text>

        {/* Stats */}
        <View
          style={{
            flexDirection: "row",
            marginTop: 24,
            backgroundColor: "#f8fafc",
            borderRadius: 16,
            padding: 16,
            width: "100%",
          }}
        >
          <View style={{ flex: 1, alignItems: "center" }}>
            <Text style={{ fontSize: 22, fontWeight: "bold", color: COLORS.primary }}>
              12
            </Text>
            <Text style={{ fontSize: 13, color: COLORS.textLight, marginTop: 4 }}>
              คำสั่งซื้อ
            </Text>
          </View>
          <View style={{ width: 1, backgroundColor: "#e2e8f0" }} />
          <View style={{ flex: 1, alignItems: "center" }}>
            <Text style={{ fontSize: 22, fontWeight: "bold", color: COLORS.success }}>
              ฿5.2k
            </Text>
            <Text style={{ fontSize: 13, color: COLORS.textLight, marginTop: 4 }}>
              ยอดซื้อ
            </Text>
          </View>
          <View style={{ width: 1, backgroundColor: "#e2e8f0" }} />
          <View style={{ flex: 1, alignItems: "center" }}>
            <Text style={{ fontSize: 22, fontWeight: "bold", color: COLORS.accent }}>
              150
            </Text>
            <Text style={{ fontSize: 13, color: COLORS.textLight, marginTop: 4 }}>
              แต้มสะสม
            </Text>
          </View>
        </View>
      </View>

      {/* Personal Info */}
      <View
        style={{
          marginTop: 20,
          marginHorizontal: isTablet ? 32 : 16,
          backgroundColor: COLORS.surface,
          borderRadius: 20,
          padding: 20,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.05,
          shadowRadius: 8,
          elevation: 3,
        }}
      >
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <Text
            style={{
              fontSize: 18,
              fontWeight: "700",
              color: COLORS.text,
            }}
          >
            📋 ข้อมูลส่วนตัว
          </Text>
          <TouchableOpacity>
            <Text style={{ color: COLORS.primary, fontWeight: "600" }}>แก้ไข</Text>
          </TouchableOpacity>
        </View>

        {[
          { label: "ชื่อ", value: "Chinabud" },
          { label: "นามสกุล", value: "Shopowner" },
          { label: "อีเมล", value: "chinabud@shop.com" },
          { label: "เบอร์โทร", value: "098-765-4321" },
        ].map((item, index) => (
          <View
            key={index}
            style={{
              paddingVertical: 14,
              borderBottomWidth: index < 3 ? 1 : 0,
              borderBottomColor: "#f1f5f9",
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Text style={{ color: COLORS.textLight, fontSize: 15 }}>{item.label}</Text>
            <Text style={{ fontWeight: "600", color: COLORS.text, fontSize: 15 }}>{item.value}</Text>
          </View>
        ))}
      </View>

      {/* Address */}
      <View
        style={{
          marginTop: 16,
          marginHorizontal: isTablet ? 32 : 16,
          backgroundColor: COLORS.surface,
          borderRadius: 20,
          padding: 20,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.05,
          shadowRadius: 8,
          elevation: 3,
        }}
      >
        <Text
          style={{
            fontSize: 18,
            fontWeight: "700",
            color: COLORS.text,
            marginBottom: 12,
          }}
        >
          📍 ที่อยู่จัดส่งหลัก
        </Text>
        <View
          style={{
            backgroundColor: "#f8fafc",
            padding: 16,
            borderRadius: 12,
            borderLeftWidth: 4,
            borderLeftColor: COLORS.primary,
          }}
        >
          <Text style={{ color: COLORS.text, lineHeight: 22, fontSize: 15 }}>
            เลขที่ 128/45 ซอยสุขสันต์ 5 ถนนลาดพร้าว{"\n"}
            แขวงคลองเจ้าคุณสิงห์ เขตลาดพร้าว{"\n"}
            กรุงเทพมหานคร 10310
          </Text>
        </View>
      </View>

      {/* Menu Items */}
      <View
        style={{
          marginTop: 16,
          marginHorizontal: isTablet ? 32 : 16,
          backgroundColor: COLORS.surface,
          borderRadius: 20,
          overflow: "hidden",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.05,
          shadowRadius: 8,
          elevation: 3,
          marginBottom: 32,
        }}
      >
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingVertical: 18,
              paddingHorizontal: 20,
              borderBottomWidth: index < menuItems.length - 1 ? 1 : 0,
              borderBottomColor: "#f1f5f9",
            }}
            activeOpacity={0.7}
          >
            <Text style={{ fontSize: 22, marginRight: 16 }}>{item.icon}</Text>
            <Text style={{ flex: 1, fontSize: 16, color: COLORS.text, fontWeight: "500" }}>
              {item.label}
            </Text>
            {item.badge && (
              <View
                style={{
                  backgroundColor: COLORS.danger,
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  borderRadius: 12,
                  marginRight: 12,
                }}
              >
                <Text style={{ color: "#fff", fontSize: 12, fontWeight: "bold" }}>
                  {item.badge}
                </Text>
              </View>
            )}
            <Text style={{ color: COLORS.textLight, fontSize: 18 }}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Logout Button */}
      <TouchableOpacity
        style={{
          marginHorizontal: isTablet ? 32 : 16,
          marginBottom: 40,
          backgroundColor: "#fef2f2",
          paddingVertical: 18,
          borderRadius: 16,
          alignItems: "center",
          borderWidth: 1,
          borderColor: "#fecaca",
        }}
      >
        <Text style={{ color: COLORS.danger, fontSize: 17, fontWeight: "700" }}>
          ออกจากระบบ
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default Profile;
