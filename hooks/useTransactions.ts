//react custom hook file

import { useCallback, useState } from "react";
import { Alert } from "react-native";

import { db } from "@/lib/database";
import { TransactionProps } from "@/type";
import { addDoc, collection, deleteDoc, doc, getDocs, limit, orderBy, query, where } from "firebase/firestore";

// const API_URL = "http://192.168.31.158:5001/api"
// const API_URL = "https://wallet-rn-backend.onrender.com/api";

export const useTransactions = (userId : string) => {
    const [transactions, setTransactions] = useState<TransactionProps[]>([]);
    const [transactionsRecent, setTransactionRecent] = useState<TransactionProps[]>([]);
    const [summary, setSummary]=useState({
        balance: 0,
        income: 0,
        expenses: 0,
    });
    const [isLoading, setIsLoading] = useState(true);

    // useCallback is used for performance reasons, it will memorize the function
    const fetchTransactions = useCallback( async() => {
        try {
            // const response = await fetch(`${API_URL}/transactions/${userId}`);
            // const data = await response.json();
            // setTransactions(data);
            console.log("fetchTransactions run..")
            const q = query(collection(db, "transactions"), where("user_id", "==", userId), orderBy("created_at","desc"));
            const querySnapshot = await getDocs(q);
            const data: TransactionProps[] = [];
            querySnapshot.forEach((doc) => {
            // doc.data() is never undefined for query doc snapshots
            // console.log(doc.id, " => ", doc.data());
                data.push({
                    id: doc.id,
                    user_id: doc.data().user_id,
                    amount: doc.data().amount,
                    category: doc.data().category,
                    title: doc.data().title,
                    created_at:doc.data().created_at,
                })
            });
            setTransactions(data);


        } catch (error : any) {
            console.error("Error fetching transactions:", error.message || error);
        }
    },[userId]);

    const fetchTransactionsRecent = useCallback( async ()=>{
        try {
            console.log("fetchTransactionsRecent run..")
            const q = query(collection(db, "transactions"), where("user_id", "==", userId), orderBy("created_at","desc"), limit(5));
            const querySnapshot = await getDocs(q);
            const data: TransactionProps[] = [];
            querySnapshot.forEach((doc) => {
            // doc.data() is never undefined for query doc snapshots
            // console.log(doc.id, " => ", doc.data());
                data.push({
                    id: doc.id,
                    user_id: doc.data().user_id,
                    amount: doc.data().amount,
                    category: doc.data().category,
                    title: doc.data().title,
                    created_at:doc.data().created_at,
                })
            });
            setTransactionRecent(data);


        } catch (error : any) {
            console.error("Error fetching transactions:", error.message || error);
        }
    },[userId])

    const fetchSummary = useCallback(async()=>{
        try {
            // const response = await fetch(`${API_URL}/transactions/summary/${userId}`);
            // const data = await response.json();
            // setSummary(data);
            console.log("fetchSummary run..")
            const q = query(collection(db, "transactions"), where("user_id", "==", userId));
            const querySnapshot = await getDocs(q);;
            let balance = 0;
            let income = 0;
            let expenses = 0;

            querySnapshot.forEach((doc)=>{
                const data = doc.data();
                balance += data.amount || 0;
                if(data.amount > 0){
                    income += data.amount || 0;
                }
                if(data.amount < 0){
                    expenses+=data.amount || 0;
                }
            });

            setSummary({
                balance,
                income,
                expenses
            })

        } catch (error) {
            console.error("Error fetching summary:", error);
        }
    },[userId]);

    const loadData = useCallback(async()=>{
        if(!userId) return;

        setIsLoading(true);

        try {
            // can be run in parallel
            await Promise.all([
                fetchTransactionsRecent(), 
                // fetchTransactions(),  
                fetchSummary()]);
            // await fetchTransactions()
            // await fetchSummary()
        } catch (error) {
            console.error("Error loading data:", error);
        }finally{
            setIsLoading(false);
        }
    },[
        fetchTransactionsRecent,
        fetchTransactions, 
        fetchSummary,
         userId]);

    const deleteTransaction = async (id: string) => {
        try {
            // const response = await fetch(`${API_URL}/transactions/${id}`, {method:"DELETE"});
            // if(!response.ok) throw new Error("Failed to delete transaction");

            await deleteDoc(doc(db, "transactions", id));

            //Refresh data deletion
            loadData();
            Alert.alert("Success","Transaction deleted successfully");
        } catch (error : any) {
            console.error("Error deleting transaction:", error);
            Alert.alert("Error", error.message);
        }
    };
    const createTransaction = async(userId : string, title :string, amount:number, category:string) =>{
        try {
            setIsLoading(true);
            await addDoc(collection(db, "transactions"), {
                    user_id: userId,
                    title,
                    amount,
                    category,
                    created_at: new Date()
            });
            Alert.alert("Success","Transaction created successfully");
            setIsLoading(false);

        } catch (error:any) {
            console.error("Error creating transaction:", error);
            Alert.alert("Error", error.message);
        }
    }

    return {
        transactions,
        transactionsRecent,
        summary,
        isLoading,
        loadData,
        deleteTransaction,
        createTransaction
    }


};