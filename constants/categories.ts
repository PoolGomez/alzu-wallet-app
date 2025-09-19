import { Ionicons } from "@expo/vector-icons";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

type CategorySelector = {
  id: string;
  name: string;
  icon: IconName;
};

export const CATEGORIES_INCOME:CategorySelector[]  = [
//   { id: "food", name: "Alimentos", icon: "fast-food" },
//   { id: "shopping", name: "Compras", icon: "cart" },
//   { id: "transportation", name: "Transporte", icon: "car" },
//   { id: "entertainment", name: "Entretenimiento", icon: "film" },
//   { id: "bills", name: "Bingo", icon: "receipt" },
  { id: "cash", name: "Efectivo", icon: "cash" },

  { id: "salary", name: "Sueldo", icon: "wallet" },
  { id: "card", name: "Transferencias", icon: "card" },
  { id: "business", name: "Negocios", icon: "business" },

//    { id: "salary", name: "Sueldo", icon: "wallet" }, // salario del trabajo
//   { id: "loan", name: "Préstamos", icon: "cash-outline" }, // dinero prestado
  { id: "sales", name: "Ventas", icon: "pricetag" }, // ventas o comercio
  { id: "investments", name: "Inversiones", icon: "trending-up" }, // dividendos/intereses
  { id: "savings", name: "Ahorros", icon: "archive" }, // retiros de ahorros
  { id: "gifts", name: "Regalos", icon: "gift" }, // obsequios
  { id: "refunds", name: "Reembolsos", icon: "return-down-back" }, // devoluciones
  { id: "other", name: "Otros", icon: "ellipsis-horizontal" }, // catch-all

];

export const CATEGORIES_EXPENSE:CategorySelector[]  = [
  { id: "food", name: "Alimentos", icon: "fast-food" },
  { id: "shopping", name: "Compras", icon: "cart" },
  { id: "transportation", name: "Transporte", icon: "car" },
  { id: "entertainment", name: "Entretenimiento", icon: "film" },
//   { id: "bills", name: "Bingo", icon: "receipt" },
  { id: "education", name: "Educación", icon: "school" }, // cursos, universidad
  { id: "housing", name: "Alquiler", icon: "home" }, // alquiler, hipoteca
  { id: "travel", name: "Viajes", icon: "airplane" }, // vuelos, hoteles
  { id: "health", name: "Salud", icon: "medkit" }, // médicos, medicinas
  { id: "bills", name: "Servicios", icon: "receipt" }, // luz, agua, internet
  { id: "other", name: "Otros", icon: "ellipsis-horizontal" },
];