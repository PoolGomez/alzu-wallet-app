import { useAuthContext } from '@/contexts/UserContext';
import { Redirect, Stack } from 'expo-router';

export default function AuthRoutesLayout() {


// const context = useAuthContext()
// if(context.current){
//   return <Redirect href={"/"} />
// }

const authContext = useAuthContext();
console.log("_layout auth:" , authContext.current ? "si" :"no")
if(authContext.current) return <Redirect href={"/"} />

  return <Stack screenOptions={{headerShown : false}} />
}