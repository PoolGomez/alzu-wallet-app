import { Timestamp } from "firebase/firestore";
import { ThemeType } from "./constants/colors";

interface TabBarIconProps {
    focused: boolean;
    icon: ImageSourcePropType;
    title: string;

    theme: ThemeType // add pg
}


interface SummaryProps {
    balance: number;
    income: number;
    expenses: number;
}

// export type Category =
//   | "Alimentos"
//   | "Compras"
//   | "Transporte"
//   | "Entretenimiento"
//   | "Bingo"
//   | "Ingresos"
//   | "Otros"

export type Category =
  |"Efectivo"
  |"Sueldo"
  |"Transferencias"
  |"Negocios"
  |"Ventas"
  |"Inversiones"
  |"Ahorros"
  |"Regalos"
  |"Reembolsos"
  |"Otros"
  |"Alimentos"
  |"Compras"
  |"Transporte"
  |"Entretenimiento"
  |"Educación"
  |"Alquiler"
  |"Viajes"
  |"Salud"
  |"Servicios"


interface TransactionProps {
    id: string,
    user_id: string,
    amount: number,
    category: Category,
    title: string,
    created_at: Timestamp,
}

