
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

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 28,
        paddingVertical: 48,
        backgroundColor: '#FFF6D8',
    },
    nome: {
        marginBottom: 20,
        color: '#49382D',
        fontSize: 30,
        fontWeight: '700',
        lineHeight: 38,
        textAlign: 'center',
    },
    texto: {
        padding: 22,
        borderRadius: 16,
        backgroundColor: '#FFE9A8',
        color: '#715846',
        fontSize: 17,
        lineHeight: 27,
        textAlign: 'center',
    },
});
  