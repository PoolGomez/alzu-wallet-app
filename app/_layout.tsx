import SafeScreen from '@/components/SafeScreen';
import { UserProvider } from '@/contexts/UserContext';
import { Slot } from "expo-router";
import { StatusBar } from 'expo-status-bar';


export default function RootLayout() {

  return (
    <>
    <UserProvider>
        <SafeScreen>
          <Slot />
        </SafeScreen>
        <StatusBar style="light"  />
    </UserProvider>
    </>
  )
}
