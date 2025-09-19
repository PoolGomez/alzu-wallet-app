import { styles } from "@/assets/styles/auth.styles";
import { useAuthContext } from "@/contexts/UserContext";
// import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
// import { COLORS } from "../../constants/colors";

export default function SignUpScreen(){

    const context = useAuthContext()
    // const authContext = useAuth()

    const [displayName, setDisplayName] = useState('')
    const [emailAddress, setEmailAddress] = useState('')
    const [password, setPassword] = useState('')

    const [error, setError] = useState('')

     const onSignUpPress = async () => {

        try {


        // await context.register(emailAddress, password, displayName);
          await context.register(emailAddress,password,displayName);


        router.replace('/')

        } catch (err: any) {
        // See https://clerk.com/docs/custom-flows/error-handling
        // for more info on error handling
        if(err.errors?.[0]?.code === "form_identifier_exists"){
            setError("Esa dirección de correo electrónico ya está en uso. Por favor, intenta con otra.");
        }else{
            setError("Ocurrió un error. Por favor, inténtalo de nuevo.");
        }
        console.log(err)

        }
    }

    return(
           <KeyboardAwareScrollView 
        style={{flex:1}}
        contentContainerStyle={{flexGrow: 1}}
        enableOnAndroid={true}
        enableAutomaticScroll={true}
        // extraScrollHeight={100}
    >
      <View style={styles.container}>
        <Image source={require('../../assets/images/revenue-i2.png')} style={styles.illustration}
        />
        <Text style={styles.title}>Crear Cuenta</Text>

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
            value={displayName}
            placeholder="Ingrese su nombre"
            placeholderTextColor="#9A8478"
            onChangeText={(name) => setDisplayName(name)}
        />

        <TextInput
            style={[styles.input, error && styles.errorInput]}
            autoCapitalize="none"
            value={emailAddress}
            placeholder="Ingrese su correo"
            placeholderTextColor="#9A8478"
            onChangeText={(email) => setEmailAddress(email)}
        />
        <TextInput
            style={[styles.input, error && styles.errorInput]}
            value={password}
            placeholder="Ingrese su contraseña"
            placeholderTextColor="#9A8478"
            secureTextEntry={true}
            onChangeText={(password) => setPassword(password)}
        />
        <TouchableOpacity style={styles.button} onPress={onSignUpPress}>
          <Text style={styles.buttonText}>Registrar</Text>
        </TouchableOpacity>

        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>¿Ya tienes una cuenta?</Text>
          <TouchableOpacity onPress={()=>router.back()}>
            <Text style={styles.linkText}>Iniciar Sesión</Text>
          </TouchableOpacity>
        </View>

      </View>
    </KeyboardAwareScrollView>
    )
}