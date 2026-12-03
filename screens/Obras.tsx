import React from 'react';
import {StyleSheet, Text, View, Image, TouchableOpacity, ScrollView} from 'react-native';
import * as Speech from  'expo-speech';

export default function Detalhes({ route, navigation }) {

  const {obras} = route.params;

  const lerDescricao = ()=> {

       const texto = ` ${obras.titulo}. ${obras.descricao}.`;
       Speech.speak(texto, {
        language: 'pt-BR',
        rate: 0.9,
        pitch: 1.0
        });
  };

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.container}
    >

      <Image
        source={obras.imagem_O}
        style={styles.imagem}/>


      <Text style={styles.titulo}>
        {obras.titulo}
      </Text>

      <Text style={styles.informacao}>
        Descrição: {obras.descricao}
      </Text>

<View style={styles.botoesSpeech}>
      <TouchableOpacity
        style={styles.botaoSpeech}
        onPress={lerDescricao}
      >
        <Text style={styles.textoBotao}>
          Escutar Descrição
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botaoSpeech}
        onPress={() => Speech.stop()}
      >
        <Text style={styles.textoBotao}>
          Parar Escuta 
           </Text>
      </TouchableOpacity>
</View>
      <TouchableOpacity
        style={styles.botaoVoltar}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.textoBotao}>
          Voltar
        </Text>
      </TouchableOpacity>

    </ScrollView>

  );

}
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    alignItems: 'center',
    backgroundColor: '#FFF6D8'
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#FFF6D8'
  },
  imagem: {
    width: 220,
    height: 220,
    marginBottom: 18,
    resizeMode: 'contain'
  },
  titulo: {
    color: '#C95118',
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16
  },
  informacao: {
    color: '#715846',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 14
  },
  botaoSpeech: {
    flex: 1,
    padding: 14,
    borderRadius: 8,
    backgroundColor: '#C95118',
    marginTop: 8,
    marginHorizontal: 4,
    alignItems: 'center'
  },
  botoesSpeech: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center'
  },
  botaoVoltar: {
    padding: 14,
    borderRadius: 8,
    backgroundColor: '#d4840d',
    marginTop: 12
  },
  textoBotao: {
    color: '#ffffff',
    fontWeight: '700'
  }
});