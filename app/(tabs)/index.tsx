// import { useAuthContext } from '@/contexts/UserContext';
// import { useTransactions } from '@/hooks/useTransactions';
// import { useState } from 'react';
import { BalanceCard } from "@/components/BalanceCard";
import NoTransactionsFound from "@/components/NoTransactionsFound";
import PageLoader from "@/components/PageLoader";
import { TransactionItem } from "@/components/TransactionItem";
import { useAuthContext } from "@/contexts/UserContext";
import { useTransactions } from "@/hooks/useTransactions";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
// import { styles } from "../../assets/styles/home.styles";

export default function Index() {
  // console.log("Renderizando index sreen");

  const { current, theme } = useAuthContext();

  const { transactions, transactionsRecent, summary, isLoading, loadData, deleteTransaction } =
    useTransactions(current?.uid || "");
  const [refreshing, setRefreshing] = useState(false);

  const handleDelete = (id: string) => {
    Alert.alert(
      "Eliminar Transacción",
      "¿Estás seguro de que quieres eliminar esta transacción?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: () => deleteTransaction(id),
        },
      ]
    );
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (isLoading && !refreshing) return <PageLoader />;

  const styles = StyleSheet.create({

  content: {
    padding: 20,
    paddingBottom: 0,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 0,
    paddingHorizontal: 0,
    paddingVertical: 6,
  },
  headerLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  headerLogo: {
    width: 75,
    height: 75,
  },
  welcomeContainer: {
    flex: 1,
  },
  // welcomeText: {
  //   fontSize: 14,
  //   color: COLORS.textLight,
  //   marginBottom: 2,
  // },
  // usernameText: {
  //   fontSize: 16,
  //   fontWeight: "600",
  //   color: COLORS.text,
  // },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: theme.text,
  },
  addButton: {
    backgroundColor: theme.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,

    justifyContent:"center"
  },
  addButtonIncome: {
    backgroundColor: theme.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,

    justifyContent:"center"
  },
  addButtonExpense: {
    backgroundColor: theme.expense,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,

    justifyContent:"center"
  },

  addButtonText: {
    color: theme.white,
    fontWeight: "600",
    marginLeft: 4,
  },
  logoutButton: {
    padding: 10,
    borderRadius: 20,
    backgroundColor: theme.card,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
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
  statDivider: {
    borderRightWidth: 1,
    borderColor: theme.border,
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: theme.text,
    marginBottom: 15,
  },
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
  transactionsContainer: {
    marginBottom: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.background,
  },
  emptyState: {
    backgroundColor: theme.card,
    borderRadius: 16,
    padding: 30,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    shadowColor: theme.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  emptyStateIcon: {
    marginBottom: 16,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: theme.text,
    marginBottom: 8,
  },
  emptyStateText: {
    color: theme.textLight,
    fontSize: 14,
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 20,
  },
  emptyStateButton: {
    backgroundColor: theme.primary,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  emptyStateButtonText: {
    color: theme.white,
    fontWeight: "600",
    marginLeft: 6,
  },
  transactionsHeaderContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    paddingBottom: 5,
  },
  transactionsList: {
    flex: 1,
    marginHorizontal: 20,
  },
  transactionsListContent: {
    paddingBottom: 20,
  },



  typeSelector: {
    flexDirection: "row",
    marginBottom: 20,
    gap: 10,
  },
  typeButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: theme.border,
  },
  typeButtonActive: {
    backgroundColor: theme.primary,
    borderColor: theme.primary,
  },
  typeIcon: {
    marginRight: 8,
  },
  typeButtonText: {
    color: theme.text,
    fontSize: 16,
    fontWeight: "500",
  },

  typeButtonTextActive: {
    color: theme.white,
  },
  typeButtonExpense:{
    backgroundColor: theme.expense,
    borderColor: theme.expense,
  },
  typeButtonIncome:{
    backgroundColor: theme.income,
    borderColor: theme.income,
  },


  buttonContainerMoreTransactions: {
    // backgroundColor: COLORS.income,
    // flex: 1,
    justifyContent: "center",
    // paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: theme.border,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom:15,
  },
  moreButton: {
    fontSize: 16,
    color: theme.primary,
    fontWeight: "600",
  }

});

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : "height"}>
    <ScrollView 
      className='bg-white h-full' 
      keyboardShouldPersistTaps="handled"
    >
    <View style={{flex: 1, backgroundColor: theme.background,}}>
      
      <View style={{padding: 20,
    paddingBottom: 0}}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image
              source={require("../../assets/images/logo.png")}
              style={styles.headerLogo}
              resizeMode="contain"
            />
            <View style={styles.welcomeContainer}>
              <Text style={{fontSize: 14,
    color: theme.textLight,
    marginBottom: 2,}}>Bienvenido,</Text>
              <Text style={{fontSize: 16,
    fontWeight: "600",
    color: theme.text,}}>{current?.displayName}</Text>
            </View>
          </View>

          {/* <View style={styles.headerRight}>
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => router.push("/create")}
            >
              <Ionicons name="add" size={20} color="#FFF" />
              <Text style={styles.addButtonText}>Agregar</Text>
            </TouchableOpacity>

            <SignOutButton />
          </View> */}
        </View>
            
        <View style={styles.typeSelector}>
          
          {/* INCOME SELECTOR */}
          <TouchableOpacity
            style={[styles.typeButton, styles.typeButtonIncome]}
            onPress={() => router.push("/new-income")}
          >
            <Ionicons
              name="arrow-up-circle"
              size={22}
              color={theme.white}
              style={styles.typeIcon}
            />
            <Text style={[styles.typeButtonText, styles.typeButtonTextActive]}>
              Ingreso
            </Text>
          </TouchableOpacity>

          {/* EXPENSE SELECTOR */}
          <TouchableOpacity
            style={[styles.typeButton, styles.typeButtonExpense]}
            onPress={() => router.push("/new-expense")}
          >
            <Ionicons
              name="arrow-down-circle"
              size={22}
              color={theme.white}
              style={styles.typeIcon}
            />
            <Text style={[styles.typeButtonText, styles.typeButtonTextActive]}>
              Gasto
            </Text>
          </TouchableOpacity>

          
        </View>

        <BalanceCard summary={summary} theme={theme} />

        <View style={styles.transactionsHeaderContainer}>
          <Text style={styles.sectionTitle}>Transacciones recientes</Text>

          <TouchableOpacity style={styles.buttonContainerMoreTransactions}>
            {/* <Ionicons name="ellipsis-horizontal" size={18} color={COLORS.primary} /> */}
            <Text style={styles.moreButton}>Ver Todos</Text>
            
          </TouchableOpacity>

        </View>
      </View>

      {/* FlatList is a performant way to render long lists in React Native */}
      {/* it renders items lazily -  only those on the screen. */}

      <FlatList
        style={styles.transactionsList}
        contentContainerStyle={styles.transactionsListContent}
        data={transactionsRecent}
        renderItem={({ item }) => (
          <TransactionItem item={item} onDelete={handleDelete} theme={theme}/>
        )}
        ListEmptyComponent={<NoTransactionsFound />}
        scrollEnabled={false}
        // showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </View>
    </ScrollView>
    </KeyboardAvoidingView>
  );
}


