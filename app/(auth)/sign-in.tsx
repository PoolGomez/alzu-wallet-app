import { styles } from '@/assets/styles/auth.styles';
import { useAuthContext } from '@/contexts/UserContext';
// import { Ionicons } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
// import { COLORS } from '../../constants/colors';

export default function SignInScreen (){

   const router = useRouter()
  const {login} = useAuthContext();
  // const {authLogin} = useAuth();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [emailAddress, setEmailAddress] = useState('')
  const [password, setPassword] = useState('')
   const [error, setError] = useState('')


     // Handle the submission of the sign-in form
  const onSignInPress = async () => {
    // if (!isLoaded) return

    // Start the sign-in process using the email and password provided
    setIsSubmitting(true)
    try {


      await login(emailAddress, password);
      // await authLogin(emailAddress,password)
      router.replace('/')

    } catch (err : any) {
      // See https://clerk.com/docs/custom-flows/error-handling
      // for more info on error handling
      if(err.errors?.[0]?.code === "form_password_incorrect"){
        setError("La contraseña es incorrecta. Por favor, inténtalo de nuevo.");
      }else{
        setError("Ocurrió un error. Por favor, inténtalo de nuevo.");
      }
    }finally{
      setIsSubmitting(false);
    }
  }

  return (
    <KeyboardAwareScrollView 
        style={{flex:1}}
        contentContainerStyle={{flexGrow: 1}}
        enableOnAndroid={true}
        enableAutomaticScroll={true}
        extraScrollHeight={30}
    >
        <View style={styles.container} >
            <Image source={require('../../assets/images/revenue-i4.png')} style={styles.illustration}/>
            <Text style={styles.title}>Iniciar Sesión</Text>

            {error ? (
                <View style={styles.errorBox}>
                    {/* <Ionicons name="alert-circle" size={20} color={COLORS.expense} /> */}
                    <Text style={styles.errorText}>{error}</Text>
                    {/* <TouchableOpacity onPress={()=>setError("")}>
                        <Ionicons name="close" size={20} color={COLORS.textLight} />
                    </TouchableOpacity> */}
                </View>
            ): null}
            

            <TextInput
                style={[styles.input, error && styles.errorInput]}
                autoCapitalize="none"
                value={emailAddress}
                placeholder="Ingrese su correo"
                placeholderTextColor="#9A8478"
                onChangeText={(emailAddress) => setEmailAddress(emailAddress)}
            />
            <TextInput
                style={[styles.input, error && styles.errorInput]}
                value={password}
                placeholder="Ingrese su contraseña"
                placeholderTextColor="#9A8478"
                secureTextEntry={true}
                onChangeText={(password) => setPassword(password)}
            />
            
            <TouchableOpacity  style={styles.button} onPress={onSignInPress} disabled={isSubmitting}>
              <View style={{flex: 1,                // ocupa todo el espacio disponible
                  flexDirection: "row",   // coloca los hijos en fila horizontal
                  alignItems: "center",   // centra verticalmente
                  justifyContent: "center"
                }}
              >
                {isSubmitting ? (
                  <>
                  <ActivityIndicator color={"white"} size={"small"} style={{paddingHorizontal:8}} />
                  <Text style={styles.buttonText}>Ingresando...</Text>
                  </>
                ):(
                  <Text style={styles.buttonText}>Ingresar</Text>
                )}
                
              </View>
            </TouchableOpacity>

            <View style={styles.footerContainer}>
                <Text style={styles.footerText}>¿No tienes una cuenta?</Text>
                <Link href="/sign-up" asChild>
                    <TouchableOpacity>
                        <Text style={styles.linkText}>Registrate</Text>
                    </TouchableOpacity>
                </Link>
                
            </View>
        </View>
    </KeyboardAwareScrollView>
  )
}

