import React from 'react';
import {StyleSheet, Text, View, Image, TouchableOpacity, ScrollView} from 'react-native';
import * as Speech from  'expo-speech';


export default function Detalhes_Filosofos({ route, navigation }) {

  const {filosofos} = route.params;
 const criaItem = ({item}) => (
    <View style={styles.itemObra}>
      <Image
        source={item.imagem_O}
        style={styles.imagemObra}
      />

      <View style={styles.detalhesObra}>

        <Text style={styles.tituloObra}>
          {item.titulo}
        </Text>

        <Text style={styles.informacao}>
          Ano: {item.ano_lancamento}
        </Text>

        <Text style={styles.descricao}>
          {item.descricao}
        </Text>
      </View>
    </View>
  );


  return (

    <View style={styles.container}>

      <ScrollView>
        <Text style={styles.titulo}>
          {filosofos.nome}
        </Text>

        <Text style={styles.informacao}>
          Época: {filosofos.epoca}
        </Text>

        <Image
          source={filosofos.imagem_S}
          style={styles.imagem}
        />

        <Text style={styles.informacao}>
          Conceitos: {filosofos.conceitos}
        </Text>

        <Text style={styles.textoF}>
          Obras:
        </Text>

        <FlatList
        data={filosofos.obras}
        renderItem={criaItem}
        keyExtractor={item => item.id.toString()}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.contemFlatList}
        />
      </ScrollView>

      <TouchableOpacity
        style={styles.botaoVoltar}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.textoBotao}>
          Voltar
        </Text>
      </TouchableOpacity>

    </View>

  );

}