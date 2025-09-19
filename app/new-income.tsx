import { styles } from '@/assets/styles/create.styles';
import { CATEGORIES_INCOME } from '@/constants/categories';
import { COLORS } from '@/constants/colors';
import { useAuthContext } from '@/contexts/UserContext';
import { useTransactions } from '@/hooks/useTransactions';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';



export default function NewEIncome() {

const router = useRouter();
const userLogged = useAuthContext()

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

    const [selectedCategory, setSelectedCategory] = useState("");
  const [isExpense, setIsExpense] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

    const { createTransaction} = useTransactions(userLogged.current?.uid || "");

     const handleAmountChange = (text: string) => {
    // Permitir solo números y un punto decimal
    const regex = /^\d*\.?\d{0,2}$/; // Solo permite hasta 2 decimales
    if (regex.test(text)) {
      setAmount(text);
    }
  };

   const handleCreate = async () => {
    // validations
    if (!title.trim()) return Alert.alert("Error", "Por favor, ingrese una descripción de la transacción");
    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      Alert.alert("Error", "Por favor, ingrese un monto válido.");
      return;
    }

    if (!selectedCategory) return Alert.alert("Error", "Por favor, seleccione una categoría");

    setIsLoading(true);
    try {
      // Format the amount (negative for expenses, positive for income)
      const formattedAmount = Math.abs(parseFloat(amount));

      if(userLogged.current?.uid){
        await createTransaction(userLogged.current.uid, title, formattedAmount, selectedCategory)
      }else{
        throw Error("No existe datos del usuario")
      }
      
    
      Alert.alert("Correcto", "Transacción creada con éxito");
      // router.back();
      router.push("/")
    } catch (error : any) {
      Alert.alert("Error", error.message || "Error al crear la transacción");
      console.error("Error al crear la transacción:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.push("/")}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Nuevo Ingreso</Text>
        <TouchableOpacity
          style={[styles.saveButtonContainer, isLoading && styles.saveButtonDisabled]}
          onPress={handleCreate}
          disabled={isLoading}
        >
          {!isLoading && <Ionicons name="save" size={18} color={COLORS.primary} />}
          <Text style={styles.saveButton}>{isLoading ? "Guardando..." : "Guardar"}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        
        {/* AMOUNT CONTAINER */}
        <View style={styles.amountContainer}>
          <Text style={styles.currencySymbol}>S/</Text>
          <TextInput
            style={styles.amountInput}
            placeholder="0.00"
            placeholderTextColor={COLORS.textLight}
            value={amount}
            onChangeText={handleAmountChange}
            keyboardType="numeric"

          />
        </View>

        {/* INPUT CONTAINER */}
        <View style={styles.inputContainer}>
          <Ionicons
            name="create-outline"
            size={22}
            color={COLORS.textLight}
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            placeholder="Descripción..."
            placeholderTextColor={COLORS.textLight}
            value={title}
            onChangeText={setTitle}
          />
        </View>

        {/* TITLE */}
        <Text style={styles.sectionTitle}>
          <Ionicons name="pricetag-outline" size={16} color={COLORS.text} /> Categoria
        </Text>

        <View style={styles.categoryGrid}>
          {CATEGORIES_INCOME.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryButton,
                selectedCategory === category.name && styles.categoryButtonActive,
              ]}
              onPress={() => setSelectedCategory(category.name)}
            >
              <Ionicons
                name={category.icon as keyof typeof Ionicons.glyphMap}
                size={20}
                color={selectedCategory === category.name ? COLORS.white : COLORS.text}
                style={styles.categoryIcon}
              />
              <Text
                style={[
                  styles.categoryButtonText,
                  selectedCategory === category.name && styles.categoryButtonTextActive,
                ]}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {isLoading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      )}
    </View>
  );
}