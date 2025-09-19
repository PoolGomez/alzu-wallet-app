// import { COLORS } from "@/constants/colors";
import { THEMES_CONFIG } from "@/constants/themes";
import { useAuthContext } from "@/contexts/UserContext";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function Configurations() {
  const { theme } = useAuthContext();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");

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
          Ajustes
        </Text>
        <TouchableOpacity
          style={[
            { flexDirection: "row", alignItems: "center", gap: 4 },
            isLoading && { opacity: 0.5 },
          ]}
          // onPress={handleCreate}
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
          <Ionicons name="pricetag-outline" size={16} color={theme.text} /> Tema
        </Text>

        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
          {THEMES_CONFIG.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                {
                  flexDirection: "row",
                  alignItems: "center",
                  paddingHorizontal: 16,
                  paddingVertical: 10,
                  borderRadius: 20,
                  borderWidth: 1,
                },
                selectedCategory === category.name
                  ? {
                      backgroundColor: theme.primary,
                      borderColor: theme.primary,
                    }
                  : {
                      borderColor: theme.border,
                      backgroundColor: theme.white,
                    },
              ]}
              onPress={() => setSelectedCategory(category.name)}
            >
              {/* <Ionicons
                        name={category.icon}
                        size={20}
                        color={selectedCategory === category.name ? COLORS.white : COLORS.text}
                        style={styles.categoryIcon}
                        /> */}
              <Text
                // style={styles.categoryButtonTextActive}
                style={
                  // styles.categoryButtonText,
                  selectedCategory === category.name
                    ? { color: theme.white, fontSize: 14 }
                    : { color: theme.text, fontSize: 14 }
                }
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
}