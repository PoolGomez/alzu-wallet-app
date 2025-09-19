import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// import { COLORS } from "@/constants/colors";
import { useAuthContext } from "@/contexts/UserContext";
import { router } from "expo-router";
// import { styles } from "../../assets/styles/profile.styles";

const ProfileScreen = () => {
  const { logout, theme, current } = useAuthContext();

  const [editingPassword, setEditingPassword] = useState(false);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handlePasswordChange = () => {
    if (newPassword !== confirmPassword) {
      alert("Las contraseñas no coinciden");
      return;
    }
    // Lógica para actualizar contraseña
    alert("Contraseña actualizada correctamente ✅");
    setEditingPassword(false);
    setOldPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleSignOut = async () => {
    Alert.alert(
      "Cerrar sesión",
      "¿Estás seguro de que quieres cerrar sesión?",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Cerrar sesión", style: "destructive", onPress: logout },
      ]
    );
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : "height"}>
        <ScrollView 
          className='bg-white h-full' 
          keyboardShouldPersistTaps="handled"
        >
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      {/* Header */}
      <View style={{ paddingHorizontal: 20 }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            // marginBottom: 0,
            // paddingHorizontal:0,
            // paddingVertical: 6,
            // paddingBottom: 0
          }}
        >
          <View style={{ flex: 1, flexDirection: "row", alignItems: "center" }}>
            <Image
              source={require("../../assets/images/logo.png")}
              style={{ width: 75, height: 75 }}
              resizeMode="contain"
            />
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  color: theme.text,
                  fontSize: 16,
                  fontWeight: "600",
                  paddingBottom: 4,
                }}
              >
                Mis datos
              </Text>
            </View>
          </View>
        </View>

        {/* Datos del usuario */}
        <View
          style={{
            backgroundColor: theme.card,
            shadowColor: theme.shadow,
            borderRadius: 20,
            padding: 20,
            marginBottom: 20,
            shadowOffset: {
              width: 0,
              height: 2,
            },
            shadowOpacity: 0.1,
            shadowRadius: 3,
            elevation: 3,
          }}
        >
          <Text style={{ color: theme.text, fontSize: 16, fontWeight: "600" }}>
            Nombre:
          </Text>
          <Text
            style={{ color: theme.textLight, fontSize: 14, marginBottom: 8 }}
          >
            {current?.displayName}
          </Text>
          {/* <View style={styles.statDivider} /> */}
          <Text style={{ color: theme.text, fontSize: 16, fontWeight: "600" }}>
            Email:
          </Text>
          <Text
            style={{ color: theme.textLight, fontSize: 14, marginBottom: 8 }}
          >
            {current?.email}
          </Text>
        </View>

        <View style={{ flexDirection: "row", marginBottom: 10, gap: 10 }}>
          <TouchableOpacity
            style={{
              backgroundColor: theme.primary,
              borderColor: theme.border,
              flex: 1,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              paddingVertical: 12,
              borderRadius: 25,
              borderWidth: 1,
            }}
            onPress={() => router.push("/information")}
          >
            <Ionicons
              name="pencil"
              size={22}
              color={theme.white}
              style={{ marginRight: 8 }}
            />
            <Text
              style={{ color: theme.white, fontSize: 16, fontWeight: "500" }}
            >
              Actualizar mis datos
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ flexDirection: "row", marginBottom: 10, gap: 10 }}>
          <TouchableOpacity
            style={{
              backgroundColor: theme.primary,
              borderColor: theme.primary,
              flex: 1,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              paddingVertical: 12,
              borderRadius: 25,
              borderWidth: 1,
            }}
            onPress={() => router.push("/configurations")}
          >
            <Ionicons
              name="construct"
              size={22}
              color={theme.white}
              style={{ marginRight: 8 }}
            />
            <Text
              style={{ color: theme.white, fontSize: 16, fontWeight: "500" }}
            >
              Ajustes
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ flexDirection: "row", marginBottom: 10, gap: 10 }}>
          <TouchableOpacity
            style={{
              backgroundColor: theme.income,
              borderColor: theme.income,
              flex: 1,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              paddingVertical: 12,
              borderRadius: 25,
              borderWidth: 1,
            }}
            onPress={() => setEditingPassword(!editingPassword)}
          >
            <Ionicons
              name="lock-closed"
              size={22}
              color={theme.white}
              style={{ marginRight: 8 }}
            />
            <Text
              style={{ color: theme.white, fontSize: 16, fontWeight: "500" }}
            >
              Cambiar contraseña
            </Text>
          </TouchableOpacity>
        </View>

        {editingPassword && (
          <>
            <View
              style={{
                borderColor: theme.border,
                backgroundColor: theme.white,
                flexDirection: "row",
                alignItems: "center",
                borderWidth: 1,
                // borderColor: COLORS.border,
                borderRadius: 12,
                padding: 4,
                marginBottom: 20,
              }}
            >
              <Ionicons
                name="create-outline"
                size={22}
                color={theme.textLight}
                style={{ marginHorizontal: 12 }}
              />
              <TextInput
                style={{
                  color: theme.text,
                  flex: 1,
                  padding: 12,
                  fontSize: 16,
                }}
                placeholder="Descripción..."
                placeholderTextColor={theme.textLight}
                // value={title}
                // onChangeText={setTitle}
              />
            </View>
          </>
        )}

        <View style={{ flexDirection: "row", marginBottom: 20, gap: 10 }}>
          <TouchableOpacity
            style={{
              backgroundColor: theme.expense,
              borderColor: theme.expense,
              flex: 1,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              paddingVertical: 12,
              borderRadius: 25,
              borderWidth: 1,
            }}
            onPress={handleSignOut}
          >
            <Ionicons
              name="exit"
              size={22}
              color={theme.white}
              style={{ marginRight: 8 }}
            />
            <Text
              style={{ color: theme.white, fontSize: 16, fontWeight: "500" }}
            >
              Cerrar Sesión
            </Text>
          </TouchableOpacity>
        </View>

        {/* <SignOutButton /> */}
      </View>
    </View>

    </ScrollView>
    </KeyboardAvoidingView>

  );
};

export default ProfileScreen;
