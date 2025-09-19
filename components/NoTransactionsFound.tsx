import { Ionicons } from '@expo/vector-icons';
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { styles } from "../assets/styles/home.styles";
import { COLORS } from "../constants/colors";

const NoTransactionsFound = () => {
    const router = useRouter();

    return(
        <View style={styles.emptyState}>
            <Ionicons 
                name="receipt-outline"
                size={60}
                color={COLORS.textLight}
                style={styles.emptyStateIcon}
            />
            <Text style={styles.emptyStateTitle}>No hay transacciones aún</Text>
            <Text style={styles.emptyStateText}>
                Empieza a hacer un seguimiento de tus finanzas añadiendo tu primera transacción.
            </Text>
            <TouchableOpacity style={styles.emptyStateButton} onPress={()=> router.push("/profile")}>
                <Ionicons name="add-circle" size={18} color={COLORS.white} />
                <Text style={styles.emptyStateButtonText}>Agregar Transacción</Text>
            </TouchableOpacity>
        </View>
    )
}

export default NoTransactionsFound;