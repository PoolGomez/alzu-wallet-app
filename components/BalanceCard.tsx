import { ThemeType } from "@/constants/colors";
import { SummaryProps } from "@/type";
import { StyleSheet, Text, View } from "react-native";
// import { styles } from "../assets/styles/home.styles";
// import { COLORS } from "../constants/colors";

interface balanceCardProps {
  summary: SummaryProps;
  theme: ThemeType;
}

export const BalanceCard = ({ summary, theme }: balanceCardProps) => {
  const styles = StyleSheet.create({
    balanceCard: {
      backgroundColor: theme.card,
      borderRadius: 20,
      padding: 20,
      marginBottom: 20,
      shadowColor: theme.shadow,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 3,
      elevation: 3,
    },
    balanceTitle: {
      fontSize: 16,
      color: theme.textLight,
      marginBottom: 8,
    },
    balanceAmount: {
      fontSize: 32,
      fontWeight: "bold",
      color: theme.text,
      marginBottom: 20,
    },
    balanceStats: {
      flexDirection: "row",
      justifyContent: "space-between",
    },
    balanceStatItem: {
      flex: 1,
      alignItems: "center",
    },
    balanceStatLabel: {
      fontSize: 14,
      color: theme.textLight,
      marginBottom: 4,
    },
    balanceStatAmount: {
      fontSize: 18,
      fontWeight: "600",
    },
    statDivider: {
      borderRightWidth: 1,
      borderColor: theme.border,
    },
  });

  return (
    <View style={styles.balanceCard}>
      <Text style={styles.balanceTitle}>Balance Total</Text>
      <Text
        style={[
          styles.balanceAmount,
          { color: summary.balance < 0 ? theme.expense : theme.income },
        ]}
      >
        S/ {parseFloat(summary.balance.toString()).toFixed(2)}
      </Text>
      <View style={styles.balanceStats}>
        <View style={styles.balanceStatItem}>
          <Text style={styles.balanceStatLabel}>Ingresos</Text>
          <Text style={[styles.balanceStatAmount, { color: theme.income }]}>
            S/ {parseFloat(summary.income.toString()).toFixed(2)}
          </Text>
        </View>
        <View style={[styles.balanceStatItem, styles.statDivider]} />
        <View style={styles.balanceStatItem}>
          <Text style={styles.balanceStatLabel}>Gastos</Text>
          <Text style={[styles.balanceStatAmount, { color: theme.expense }]}>
            -S/ {Math.abs(parseFloat(summary.expenses.toString())).toFixed(2)}
          </Text>
        </View>
      </View>
    </View>
  );
};
