
import { StyleSheet, Text, View } from "react-native";


export default function Home () {
    return(
        <View style ={styles.container}>
            <Text style={styles.nome}>
                Filósofos e Sociólogos
            </Text>
            <Text style={styles.texto}>
                Conheça alguns filósofos e sociólogos clássicos e modernos/contemporâneos,
                suas ideias e pensamentos.
            </Text>
        </View>
    )
  }
  