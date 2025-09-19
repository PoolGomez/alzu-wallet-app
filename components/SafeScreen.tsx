import { COLORS } from '@/constants/colors';
import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const SafeScreen = ({children}:{children: ReactNode}) => {
    // const insets = useSafeAreaInsets();
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
        <View style={{
          // paddingTop: insets.top, //espaciado superior
          flex: 1, 
          backgroundColor: COLORS.background}} 
        >
            {children}
        </View>
    </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },
  // content: {
  //   flex: 1,
  //   justifyContent: "center",
  //   alignItems: "center",
  // },
  // text: {
  //   color: "white",
  //   fontSize: 18,
  // },
});

export default SafeScreen