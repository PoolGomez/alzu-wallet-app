// import { useClerk } from '@clerk/clerk-expo'
// import * as Linking from 'expo-linking'
import { useAuthContext } from '@/contexts/UserContext'
import { Ionicons } from '@expo/vector-icons'
import { Alert, TouchableOpacity } from 'react-native'
import { styles } from '../assets/styles/home.styles'
import { COLORS } from '../constants/colors'
// import { useAuth } from '../hooks/useAuth'

export const SignOutButton = () => {
  // Use `useClerk()` to access the `signOut()` function
  // const { signOut } = useClerk();
//   const { authLogout } = useAuth();
  const context = useAuthContext()
  const handleSignOut = async () => {
    Alert.alert("Cerrar sesión","¿Estás seguro de que quieres cerrar sesión?",[
      {text:"Cancelar", style:"cancel"},
      {text:"Cerrar sesión", style:"destructive", onPress: context.logout},
    ]);
  };

  return (
    <TouchableOpacity style={styles.logoutButton} onPress={handleSignOut}>
      <Ionicons name='log-out-outline' size={22} color={COLORS.text} />
    </TouchableOpacity>
  )
}