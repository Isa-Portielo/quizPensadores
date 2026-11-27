
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";


export default function Home ({navigation}) {
    return(
        <View style ={styles.container}>
            <Text style={styles.nome}>
                Filosofos e Sociologos
            </Text>
            <Text style={styles.texto}>
                Conheça alguns filosofos e sociologos classicos e modernos/contemporaneos,
                 e saiba mais sobre suas ideias e pensamentos.
            </Text>
        </View>
    )
  }
  