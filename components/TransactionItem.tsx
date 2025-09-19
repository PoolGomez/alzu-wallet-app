
import { Category, TransactionProps } from '@/type';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
// import { styles } from "../assets/styles/home.styles";
import { ThemeType } from "../constants/colors";
import { formatDate } from "../lib/utils";

//Map categorties to their respective icons

// 🔹 Definimos las categorías válidas
// type Category =
//   | "Alimentos"
//   | "Compras"
//   | "Transporte"
//   | "Entretenimiento"
//   | "Bingo"
//   | "Ingresos"
//   | "Otros"

// 🔹 Tipo de ícono según Ionicons
type IconName = React.ComponentProps<typeof Ionicons>["name"]

// 🔹 Mapeo tipado de categorías -> íconos
// const CATEGORY_ICONS: Record<Category, IconName> = {
//   Alimentos: "fast-food",
//   Compras: "cart",
//   Transporte: "car",
//   Entretenimiento: "film",
//   Bingo: "receipt",
//   Ingresos: "cash",
//   Otros: "ellipsis-horizontal",
// }

const CATEGORY_ICONS: Record<Category, IconName> = {
  Efectivo: "cash",
  Sueldo: "wallet",
  Transferencias: "card",
  Negocios: "business",
  Ventas: "pricetag",
  Inversiones: "trending-up",
  Ahorros: "archive",
  Regalos: "gift",
  Reembolsos: "return-down-back",
  Otros: "ellipsis-horizontal",
  Alimentos: "fast-food",
  Compras: "cart",
  Transporte: "car",
  Entretenimiento: "film",
  Educación: "school",
  Alquiler: "home",
  Viajes: "airplane",
  Salud: "medkit",
  Servicios: "receipt",
};

  
 




// 🔹 Tipo para cada transacción
// interface TransactionProps {
//   id: string
//   user_id: string
//   title: string
//   amount: string | number
//   category: Category
//   created_at: Date | any // 🔹 si usas Firebase.Timestamp usa: Date | Timestamp
// }
// 🔹 Props del componente
interface TransactionItemProps {
  item: TransactionProps
  onDelete: (id: string) => void,
  theme: ThemeType; 
}


export const TransactionItem = ({item, onDelete, theme}: TransactionItemProps) => {
    const isIncome = parseFloat(item.amount.toString()) > 0;
    const iconName: IconName  = CATEGORY_ICONS[item.category] ?? "pricetag-outline";


    const styles = StyleSheet.create({
        transactionCard: {
            backgroundColor: theme.card,
            borderRadius: 12,
            marginBottom: 10,
            flexDirection: "row",
            alignItems: "center",
            shadowColor: theme.shadow,
            shadowOffset: {
            width: 0,
            height: 1,
            },
            shadowOpacity: 0.1,
            shadowRadius: 2,
            elevation: 2,
        },
transactionContent: {
    flex: 1,
    flexDirection: "row",
    padding: 15,
    alignItems: "center",
  },
categoryIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  transactionLeft: {
    flex: 1,
  },
transactionTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: theme.text,
    marginBottom: 4,
  },
transactionCategory: {
    fontSize: 14,
    color: theme.textLight,
  },
transactionRight: {
    alignItems: "flex-end",
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
 transactionDate: {
    fontSize: 12,
    color: theme.textLight,
  },
deleteButton: {
    padding: 15,
    borderLeftWidth: 1,
    borderLeftColor: theme.border,
  },



    });   

    return(
        <View style={styles.transactionCard} key={item.id}>
            <TouchableOpacity style={styles.transactionContent}>
                <View style={styles.categoryIconContainer}>
                    <Ionicons name={iconName} size={22} color={isIncome ? theme.income : theme.expense} />
                </View>
                <View style={styles.transactionLeft}>
                    <Text style={styles.transactionTitle}>{item.title}</Text>
                    <Text style={styles.transactionCategory}>{item.category}</Text>
                </View>
                <View style={styles.transactionRight}>
                    <Text style={[styles.transactionAmount, {color: isIncome ? theme.income : theme.expense}]}>
                        {isIncome ? "" : "-"} S/ {Math.abs(parseFloat(item.amount.toString())).toFixed(2)}
                    </Text>
                    <Text style={styles.transactionDate}>
                        {formatDate(item.created_at)}
                        {/* {formatDate(item.created_at)} */}
                    </Text>
                </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.deleteButton} onPress={()=>onDelete(item.id)}>
                <Ionicons name={"trash-outline"} size={20} color={theme.expense} />
            </TouchableOpacity>
        </View>
    )
}