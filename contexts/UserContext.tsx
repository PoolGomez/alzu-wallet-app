import { THEMES } from "@/constants/colors";
import { auth, db } from "@/lib/database";
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile, User } from "firebase/auth";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { Alert } from "react-native";


// interface User {
//     id: string;
//     email: string;
//     name?: string;
// }
interface DataUserContext {
  name: string;
  theme: keyof typeof THEMES;
}


interface UserContextType {
    current: User | null;
    // data: DataUserContext | null;
    theme: typeof THEMES["forest"];
    login: ( email: string, password: string) => Promise<void>;
    logout: ()=>Promise<void>;
    register: (email: string, password: string, name: string) => Promise<void>;
    isLoading: boolean;
    changeDisplayName: (name: string)=>Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function useAuthContext(){
    const context = useContext(UserContext);
    if(!context){
        throw new Error("useUserContext must be used within a UserProvider");
    }
    return context;
}

interface UserProviderProps {
  children: ReactNode;
}

export function UserProvider({ children }: UserProviderProps) {
  const [user, setUser] = useState<User | null>(null);

  const [theme, setTheme] = useState(THEMES.forest); // fallback

  // const [dataUser, setDataUser] = useState<DataUserContext | null>({
  //   name: "invitado",
  //   theme: "default",
  // })
  const [isLoading, setIsLoading] = useState<boolean>(false)

  async function login(email: string, password: string) {
    setIsLoading(true)
    const loggedIn = await signInWithEmailAndPassword(auth, email, password);
    
      setUser(loggedIn.user)

      // const docRef = doc(db, "users", loggedIn.user.uid);
      // const docSnap = await getDoc(docRef);
      
      // setDataUser(docSnap.data() as DataUserContext)

          // Alert.alert('Welcome back. You are logged in')
          Alert.alert('Bienvenido de nuevo. Has iniciado sesión')
    
    setIsLoading(false)
  }

  async function logout() {
    setIsLoading(true)
    // await account.deleteSession("current");
    await signOut(auth)
    setUser(null);
    // toast('Logged out');

    setIsLoading(false)
    Alert.alert('Logged out')
  }

  async function register(email: string, password: string, name: string) {
    try{
      setIsLoading(true)
      // await account.create(ID.unique(), email, password, name);
      const userCredential = await createUserWithEmailAndPassword(auth,email,password)

      await updateProfile(userCredential.user, {
        displayName: name,
      });

      await setDoc(doc(db, "users", userCredential.user.uid),{
                name,
                theme: "default"
      });

      await login(email, password);
      // toast('Account created');
      Alert.alert('Account created');
      setIsLoading(false)
    }catch(err : any){
      console.log("error:", err)
    }
    
  }

  async function changeDisplayName(name:string){
    try {
      setIsLoading(true);
      if(auth.currentUser){
        await updateProfile(auth.currentUser ,{
                displayName: name
        })
        console.log("update info display name")
        Alert.alert("Correcto","Información actualizada");
      }else{
        console.log("usuario no existe")
        Alert.alert("Error","No se encontro el nombre del usuario");
      }
      
    } catch (error: any) {
      console.log("error:", error)
      Alert.alert("Error", error.message);
    } finally{
      setIsLoading(false);
    }
  }
  async function changeTheme(theme: string){
    
  }

  useEffect(() => {
    // init();
    setIsLoading(true);
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      // setUser(firebaseUser);
      setUser(firebaseUser);

      if(firebaseUser){
          onSnapshot(doc(db, "users", firebaseUser.uid), (docSnap) => {
          if (docSnap.exists()) {
            const docSnapData = docSnap.data() as DataUserContext;
            // setUser(data);

            if (docSnapData.theme && THEMES[docSnapData.theme]) {
              setTheme(THEMES[docSnapData.theme]);

            }
          }
        });
      }
      


      setIsLoading(false);
    });
    return () => unsubscribe();


  }, []);

  return (
    <UserContext.Provider value={{ 
      current: user, 
      theme,
      login, 
      logout, 
      register, 
      isLoading,
      changeDisplayName
      }}>
      {children}
    </UserContext.Provider>
  );
}
