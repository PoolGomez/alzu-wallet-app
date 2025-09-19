import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
// import { useState } from "react"
import { Alert } from "react-native";

import { auth, db } from "@/lib/database";
import { doc, setDoc } from "firebase/firestore";
// import { useEffect } from "react";

export const useAuth = ()  => {

    // const auth =  getAuth();
    const authRegister = async (name: string, email : string , password : string) => {
        try {
            await createUserWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                // Signed up 
                const user = userCredential.user;

                createUserInfo(user.uid, name);
                // ...

            })
            .then(()=>{
                authLogin(email,password);
            })
        } catch (error : any) {
            console.error("Error registrando usuario:", error);
            Alert.alert("Error", error.message);
        };
    };

    const createUserInfo = async (userId : string, name : string) => {
        try {
            await setDoc(doc(db, "users", userId),{
                name,
                theme: "default"
            });
        } catch (error : any) {
            console.error("Error creando informacion del usuario:", error);
            Alert.alert("Error", error.message);
        };
    };

    // const getUserInfo = async (userId) =>{
    //     try {
    //         const docRef = doc(db, "users", userId);
    //         const docSnap = await getDoc(docRef);

    //         console.log("docSnap.id:",docSnap.id);
    //         console.log("docSnap.data():",docSnap.data())

    //         setUserInfo({
    //             id: docSnap.id,
    //             name: docSnap.data().name,
    //             theme: docSnap.data().theme
    //         })
            
    //     } catch (error) {
    //         console.error("Error obteniendo informacion del usuario:", error);
    //         Alert.alert("Error", error.message);
    //     }
    // }


    const authLogin = async (email: string, password : string) => {
        try {
            await signInWithEmailAndPassword(auth, email, password)
                .then((userCredential) => {
                // Signed in 
                const user = userCredential.user;
                return user.uid;
                // ...
            })
        } catch (error : any) {
            console.error("Error al iniciar sesión:", error);
            Alert.alert("Error", error.message);
        };
    };

    const authLogout = async() => {
        try {
            await signOut(auth).then(() => {
                // Sign-out successful.
                // setUserInfo(null);
            });

        } catch (error : any) {
            console.error("Error al cerrar sesión:", error);
            Alert.alert("Error", error.message);
        }
    }

    // useEffect(()=>{
    //     const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
    //     setUserInfo(firebaseUser);
    //     setLoading(false);
    //     });
    //     return()=>unsubscribe();
    // },[])

    return {
        authRegister,
        authLogin,
        authLogout
    }
}