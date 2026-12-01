import React from 'react';
import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';

const filosofos = [
    {
        id: 1,
        nome: "Sócrates",
        epoca: "470 a.C. – 399 a.C.",
        local: "Atenas, Grécia",
        imagem_F: require('../assets/socra.jpg'),
        conceitos: "Ironia socrática, maiêutica, ética e virtude, autoconhecimento.",
       obras: [
            {
                imagem_O: require('../assets/icon.png'),
                titulo: " ",
                ano_lancamento: 1900,
                descricao: " "
            }
        ]
    },
     {
        id: 2,
        nome: "Platão",
        epoca: "428 a.C. – 348 a.C.",
        local: "Atenas, Grécia",
        imagem_F: require('../assets/platao.jpg'),
        conceitos: "Teoria das Ideias, Alegoria da Caverna, ética e política.",
        obras: [
            {
                imagem_O: require('../assets/icon.png'),
                titulo: " ",
                ano_lancamento: 1900,
                descricao: " "
            }
        ]
    },
     {
        id: 3,
        nome: "Aristóteles",
        epoca: "384 a.C. – 322 a.C.",
        local: "Estagira, Grécia",
        imagem_F: require('../assets/aristoteles.jpg'),
        conceitos: "Lógica, ética, política, metafísica.",
        obras: [
            {
                imagem_O: require('../assets/icon.png'),
                titulo: " ",
                ano_lancamento: 1900,
                descricao: " "
            }
        ]
    },
     {
        id: 4,
        nome: "Hannah Arendt",
        epoca: "1906 – 1975",
        local: "Linden-Mitte, Alemanha",
        imagem_F: require('../assets/icon.png'),
        conceitos: "Banalidade do mal, totalitarismo, vita activa.",
       obras: [
            {
                imagem_O: require('../assets/hannah.jpg'),
                titulo: " ",
                ano_lancamento: 1900,
                descricao: " "
            }
        ]
    },
     {
        id: 5,
        nome: "Simone de Beauvoir",
        epoca: "1908 – 1986",
        local: "Paris, França",
        imagem_F: require('../assets/simone2.webp'),
        conceitos: "O Outro, imanência e transcendência, liberdade e responsabilidade, questão feminina.",
       obras: [
            {
                imagem_O: require('../assets/icon.png'),
                titulo: " ",
                ano_lancamento: 1900,
                descricao: " "
            }
        ]
    },
     {
        id: 6,
        nome: "Ailton Krenak",
        epoca: "1953 – presente",
        local: "Brasil",
        imagem_F: require('../assets/ailton.jpg'),
        conceitos: "Antropologia, ecologia, ancestralidade e resistência indígena, humanidade zumbi.",
        obras: [
            {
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
        style={styles.itemLista}
        onPress = { () =>
            navigation.navigate('Detalhes_filosofos',{
               filosofos: item
            })
        }
      >
        <Image source = {item.imagem_F} style = {styles.listaImg}/>
        <View style={styles.listaDetalhes}>
        <Text style={styles.textoF}>Nome:
        <Text style={styles.textoN}> {item.nome}</Text></Text>
        <Text style={styles.textoF}>Época:
        <Text style={styles.textoN}> {item.epoca}</Text></Text>
      </View>
      </TouchableOpacity>
    )
     return (
      <View style={styles.listaContainer}>
      <FlatList
        data={filosofos}
        renderItem={criaItem}
        keyExtractor={item => item.id.toString()}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.contemFlatList}
      />
    </View>
    );
}