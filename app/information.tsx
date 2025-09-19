import { useAuthContext } from "@/contexts/UserContext";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Information() {
  const { theme, current, changeDisplayName, isLoading } = useAuthContext();

//   const [loading, setLoading] = useState(false);

  const [ nameUser, setNameUser] = useState(current?.displayName);

  const handleClickGuard = async () => {
    if(nameUser){
        await changeDisplayName(nameUser)
        router.push("/profile")
    }else{
        console.log("screen information no display name user")
    }
    
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      {/* HEADER */}
      <View
        style={{
          borderBottomColor: theme.border,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          padding: 20,
          borderBottomWidth: 1,
        }}
      >
        <TouchableOpacity
          style={{ padding: 5 }}
          onPress={() => router.push("/profile")}
        >
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={{ color: theme.text, fontSize: 18, fontWeight: "600" }}>
          Mis datos
        </Text>
        <TouchableOpacity
          style={[
            { flexDirection: "row", alignItems: "center", gap: 4 },
            isLoading && { opacity: 0.5 },
          ]}
          onPress={handleClickGuard}
          disabled={isLoading}
        >
          {!isLoading && (
            <Ionicons name="save" size={18} color={theme.primary} />
          )}
          <Text
            style={{ color: theme.primary, fontSize: 16, fontWeight: "600" }}
          >
            {isLoading ? "Guardando..." : "Guardar"}
          </Text>
        </TouchableOpacity>
      </View>

      <View
        style={{
          backgroundColor: theme.card,
          margin: 16,
          borderRadius: 16,
          padding: 16,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
        }}
      >
        <Text
          style={{
            color: theme.text,
            fontSize: 18,
            fontWeight: "600",
            marginBottom: 15,
            marginTop: 10,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Ionicons name="text" size={16} color={theme.text} /> Nombre
        </Text>

        <View
            style={{
            borderColor: theme.border,
            backgroundColor: theme.white,
            flexDirection: "row",
            alignItems: "center",
            borderWidth: 1,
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
            placeholder="Name..."
            placeholderTextColor={theme.textLight}
            value={nameUser || "cargando..."}
            onChangeText={setNameUser}
            />
        </View>

        <Text
          style={{
            color: theme.text,
            fontSize: 18,
            fontWeight: "600",
            marginBottom: 15,
            marginTop: 10,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Ionicons name="mail" size={16} color={theme.text} /> Email
        </Text>

        <View
            style={{
            borderColor: theme.border,
            backgroundColor: theme.white,
            flexDirection: "row",
            alignItems: "center",
            borderWidth: 1,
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
            placeholder="Email..."
            placeholderTextColor={theme.textLight}
            // editable={false}
            value={current?.email || ""}
            // value={title}
            // onChangeText={setTitle}
            />
        </View>


      </View>
    </View>
  );
}