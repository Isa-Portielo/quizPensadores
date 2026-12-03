import React from 'react';
import {StyleSheet, Text, View, Image, TouchableOpacity, ScrollView, FlatList} from 'react-native';

export default function Detalhes_Filosofos({ route, navigation }) {

  const {filosofos} = route.params;
 const criaItem = ({item}) => (
    <TouchableOpacity 
         style={styles.titulo}
         onPress = { () =>
             navigation.navigate('Obras',{
               obras: item
             })
         }
       >
       <Text style={styles.informacao}>Clique para ver descrição  </Text>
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
      </View>
    </View>
     </TouchableOpacity>
  );


  return (

    <View style={styles.container}>

      <ScrollView contentContainerStyle={styles.conteudo}>
        <Text style={styles.titulo}>
          {filosofos.nome}
        </Text>

        <Text style={styles.informacao}>
          Época: {filosofos.epoca}
        </Text>

        <Image
          source={filosofos.imagem_F}
          style={styles.imagem}
        />

        <Text style={styles.informacao}>
          Conceitos: {filosofos.conceitos}
        </Text>

        <Text style={styles.tituloSecao}>
          Obras:
        </Text>

    {filosofos.obras.length === 0 ? (
      <Text>Este autor não possui nenhuma obra escrita.</Text>
    ) : (
        <FlatList
        data={filosofos.obras}
        renderItem={criaItem}
        keyExtractor={item => item.id.toString()}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.contemFlatList}
        />
    )}
    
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF6D8',
  },
  conteudo: {
    paddingHorizontal: 22,
    paddingTop: 28,
    paddingBottom: 22,
  },
  titulo: {
    marginBottom: 8,
    color: '#49382D',
    fontSize: 28,
    fontWeight: '700',
  },
  informacao: {
    marginBottom: 14,
    color: '#715846',
    fontSize: 15,
    lineHeight: 23,
  },
  imagem: {
    width: '100%',
    height: 260,
    marginBottom: 18,
    borderRadius: 16,
    backgroundColor: '#FFE39B',
    resizeMode: 'cover',
  },
  tituloSecao: {
    marginTop: 4,
    marginBottom: 12,
    color: '#C95118',
    fontSize: 18,
    fontWeight: '700',
  },
  contemFlatList: {
    paddingBottom: 8,
  },
  itemObra: {
    width: 210,
    minHeight: 230,
    flexDirection: 'column',
    alignItems: 'center',
    marginRight: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#F0C34A',
    borderRadius: 12,
    backgroundColor: '#FFFEFA',
  },
  imagemObra: {
    width: 150,
    height: 130,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: '#FFE39B',
  },
  detalhesObra: {
    width: '100%',
    alignItems: 'center',
  },
  tituloObra: {
    marginBottom: 6,
    color: '#C95118',
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
  descricao: {
    color: '#715846',
    fontSize: 13,
    lineHeight: 19,
  },
  botaoVoltar: {
    minHeight: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 22,
    marginBottom: 18,
    borderRadius: 12,
    backgroundColor: '#E16B2D',
  },
  textoBotao: {
    color: '#FFFCF5',
    fontSize: 15,
    fontWeight: '700',
  },
});