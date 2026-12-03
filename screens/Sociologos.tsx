import React from 'react';
import {StyleSheet, Text, View, Image, TouchableOpacity, FlatList} from 'react-native';

const sociologos = [
    {
        id: 1,
        nome: "Karl Marx",
        epoca: "1818 – 1883",
        local: "Tréveris, Alemanha",
        imagem_S: require('../assets/karl2.jpg'),
        conceitos: "Materialismo histórico, luta de classes, alienação.",
        obras: [
            {
                id: 1,
                imagem_O: require('../assets/icon.png'),
                titulo: "O Capital",
                ano_lancamento: 1900,
                descricao: " "
            },
            {
                id: 2,
                imagem_O: require('../assets/icon.png'),
                titulo: " ",
                ano_lancamento: 1900,
                descricao: " "
            },
            {
                id: 3,
                imagem_O: require('../assets/icon.png'),
                titulo: " ",
                ano_lancamento: 1900,
                descricao: " "
            }
        ]
    },
     {
        id: 2,
        nome: "Max Weber",
        epoca: "1864 – 1920",
        local: "Erfurt, Alemanha",
        imagem_S: require('../assets/max.jpg'),
        conceitos: "Ação social, tipo ideal, autoridade.",
        obras: [
            {
                id: 1,
                imagem_O: require('../assets/icon.png'),
                titulo: " ",
                ano_lancamento: 1900,
                descricao: " "
            },
            {
                id: 2,
                imagem_O: require('../assets/icon.png'),
                titulo: " ",
                ano_lancamento: 1900,
                descricao: " "
            },
            {
                id: 3,
                imagem_O: require('../assets/icon.png'),
                titulo: " ",
                ano_lancamento: 1900,
                descricao: " "
            }
        ]
    },
     {
        id: 3,
        nome: "Émile Durkheim",
        epoca: "1858 – 1917",
        local: "Épinal, França",
        imagem_S: require('../assets/Durkheim.jpg'),
        conceitos: "Função social, anomia, consciência coletiva.",
        obras: [
            {
                id: 1,
                imagem_O: require('../assets/icon.png'),
                titulo: " ",
                ano_lancamento: 1900,
                descricao: " "
            },
            {
                id: 2,
                imagem_O: require('../assets/icon.png'),
                titulo: " ",
                ano_lancamento: 1900,
                descricao: " "
            },
            {
                id: 3,
                imagem_O: require('../assets/icon.png'),
                titulo: " ",
                ano_lancamento: 1900,
                descricao: " "
            }
        ]
    },
     {
        id: 4,
        nome: "Michel Foucault",
        epoca: "1926 – 1984",
        local: "Poitiers, França",
        imagem_S: require('../assets/foucault.jpg'),
        conceitos: "Poder, disciplina, biopoder e biopolítica, genealogia, governamentalidade.",
        obras: [
            {
                id: 1,
                imagem_O: require('../assets/icon.png'),
                titulo: " ",
                ano_lancamento: 1900,
                descricao: " "
            },
            {
                id: 2,
                imagem_O: require('../assets/icon.png'),
                titulo: " ",
                ano_lancamento: 1900,
                descricao: " "
            },
            {
                id: 3,
                imagem_O: require('../assets/icon.png'),
                titulo: " ",
                ano_lancamento: 1900,
                descricao: " "
            }
        ]
    },
     {
        id: 5,
        nome: "Lélia Gonzalez",
        epoca: "1935 – 1994",
        local: "Belo Horizonte, Brasil",
        imagem_S: require('../assets/lelia.jpeg'),
        conceitos: " ",
       obras: [
             {
                id: 1,
                imagem_O: require('../assets/icon.png'),
                titulo: " ",
                ano_lancamento: 1900,
                descricao: " "
            },
            {
                id: 2,
                imagem_O: require('../assets/icon.png'),
                titulo: " ",
                ano_lancamento: 1900,
                descricao: " "
            },
            {
                id: 3,
                imagem_O: require('../assets/icon.png'),
                titulo: " ",
                ano_lancamento: 1900,
                descricao: " "
            }
        ]
    },
     {
        id: 6,
        nome: "Zygmunt Bauman",
        epoca: "1925 – 2017",
        local: "Poznań, Polônia",
        imagem_S: require('../assets/bauman.jpg'),
        conceitos: " ",
       obras: [
            {
                id: 1,
                imagem_O: require('../assets/icon.png'),
                titulo: " ",
                ano_lancamento: 1900,
                descricao: " "
            },
            {
                id: 2,
                imagem_O: require('../assets/icon.png'),
                titulo: " ",
                ano_lancamento: 1900,
                descricao: " "
            },
            {
                id: 3,
                imagem_O: require('../assets/icon.png'),
                titulo: " ",
                ano_lancamento: 1900,
                descricao: " "
            }
        ]
    }
]
export default function Lst({navigation}){
    const criaItem =({item}) => (
      <TouchableOpacity 
        style={styles.itemList}
        onPress = { () =>
            navigation.navigate('Detalhes_Sociologos',{
               sociologos: item
            })
        }
      >
        <Image source = {item.imagem_S} style = {styles.listaImg}/>
        <View style={styles.listaDetalhes}>
        <Text style={styles.rotulo}>Nome: <Text style={styles.valor}>{item.nome}</Text></Text>
        <Text style={styles.rotulo}>Época: <Text style={styles.valor}>{item.epoca}</Text></Text>
      </View>
      </TouchableOpacity>
    )
     return (
      <View style={styles.listaContainer}>
      <FlatList
        data={sociologos}
        renderItem={criaItem}
        keyExtractor={item => item.id.toString()}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.contemFlatList}
      />
    </View>
    );
}

const styles = StyleSheet.create({
    listaContainer: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: '#FFF6D8',
    },
    contemFlatList: {
        alignItems: 'center',
        paddingHorizontal: 18,
        paddingVertical: 20,
    },
    itemList: {
        width: 230,
        minHeight: 250,
        flexDirection: 'column',
        alignItems: 'center',
        marginRight: 14,
        padding: 14,
        borderWidth: 1,
        borderColor: '#F0C34A',
        borderRadius: 14,
        backgroundColor: '#FFFEFA',
    },
    listaImg: {
        width: 180,
        height: 150,
        marginBottom: 12,
        borderRadius: 10,
        backgroundColor: '#FFE39B',
    },
    listaDetalhes: {
        width: '100%',
        alignItems: 'center',
        gap: 8,
    },
    rotulo: {
        color: '#C95118',
        fontSize: 13,
        fontWeight: '600',
        textAlign: 'center',
    },
    valor: {
        color: '#49382D',
        fontSize: 14,
        fontWeight: '500',
    },
});