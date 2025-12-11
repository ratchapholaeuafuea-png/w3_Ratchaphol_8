import { Button, Text, View, StyleSheet} from "react-native";
import { useRouter } from "expo-router"

export default function App (){

    const router = useRouter ()

    return (
        <View style= {styles.container}>
            <Text>หน้าแรก</Text>
            <Button title="go away" onPress={() =>router.navigate('/candy')}/>
        </View>
    )
}

const styles =  StyleSheet.create({
    container:{
        flex : 1,
        backgroundColor:"lightblue",
        justifyContent: "center",
        alignItems: "center"
    },
mainTitle: {
    fontSize: 20,
    fontWeight: "700"
    }
})