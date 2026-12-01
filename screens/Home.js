
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";


export default function Home ({navigation}) {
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
  