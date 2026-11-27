import React from 'react';
import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';

const filosofos = [
    {
        id: 1,
        nome: " ",
        epoca: " ",
        local: " ",
        imagem_F: require('../assets/icon.png'),
        conceitos: " ",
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
        nome: " ",
        epoca: " ",
        local: " ",
        imagem_F: require('../assets/icon.png'),
        conceitos: " ",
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
        nome: " ",
        epoca: " ",
        local: " ",
        imagem_F: require('../assets/icon.png'),
        conceitos: " ",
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
        nome: " ",
        epoca: " ",
        local: " ",
        imagem_F: require('../assets/icon.png'),
        conceitos: " ",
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
        id: 5,
        nome: " ",
        epoca: " ",
        local: " ",
        imagem_F: require('../assets/icon.png'),
        conceitos: " ",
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
        nome: " ",
        epoca: " ",
        local: " ",
        imagem_F: require('../assets/icon.png'),
        conceitos: " ",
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