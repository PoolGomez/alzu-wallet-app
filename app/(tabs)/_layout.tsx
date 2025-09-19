import { images } from "@/constants";
import { useAuthContext } from "@/contexts/UserContext";
import { TabBarIconProps } from "@/type";
import { Redirect, Tabs } from "expo-router";
import { Image, Text, View } from "react-native";

const TabBarIcon = ({ focused, icon, title, theme }: TabBarIconProps) => (
  <View
    style={{
      flex: 1,
      minWidth: 80,
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100%",
      gap: 4,
      marginTop: 48,
    }}
  >
    <Image
      source={icon}
      style={
        focused
          ? { width: 32, height: 32, tintColor: theme.primary }
          : { width: 28, height: 28, tintColor: theme.textLight }
      }
      resizeMode="contain"
    />

    <Text
      style={
        focused
          ? { fontSize: 14, fontWeight: "700", color: theme.primary }
          : { fontSize: 14, fontWeight: "700", color: theme.textLight }
      }
    >
      {title}
    </Text>
  </View>
);

export default function TabLayout() {
  const { current, theme } = useAuthContext();

  // console.log("authContext.current:", authContext.current)
  if (!current) return <Redirect href={"/sign-in"} />;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,

        tabBarStyle: {
          borderRadius: 50,
          // borderTopLeftRadius: 50,
          // borderTopRightRadius: 50,
          // borderBottomLeftRadius: 50,
          // borderBottomRightRadius: 50,

          marginHorizontal: 10,
          height: 80,
          // position: "absolute",
          bottom: 10,
          backgroundColor: "white",
          shadowColor: "#1a1a1a",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 5,
        },
      }}
    >
      <Tabs.Screen
        name="statistics"
        options={{
          // title: "Estadisticas",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon
              title="Estadísticas"
              icon={images.trend}
              focused={focused}
              theme={theme}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="index"
        options={{
          // title: 'Home',
          // title: "Index",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon
              title="Inicio"
              icon={images.home}
              focused={focused}
              theme={theme}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          // title: "Profile",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon
              title="Perfil"
              icon={images.person}
              focused={focused}
              theme={theme}
            />
          ),
        }}
      />
    </Tabs>
  );
}
