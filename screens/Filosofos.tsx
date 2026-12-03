import React from 'react';
import {StyleSheet, Text, View, Image, TouchableOpacity, FlatList} from 'react-native';

const filosofos = [
    {
        id: 1,
        nome: "Sócrates",
        epoca: "470 a.C. – 399 a.C.",
        local: "Atenas, Grécia",
        imagem_F: require('../assets/socra.jpg'),
        conceitos: "Ironia socrática, maiêutica, ética e virtude, autoconhecimento.",
       obras: []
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
                id: 1,
                imagem_O: require('../assets/plataoarepublica.jpg'),
                titulo: "A República",
                ano_lancamento: "380 a.C. - 375 a.C.",
                descricao: "A República, escrita por Platão por volta de 375 a.C. em forma de diálogo protagonizado por Sócrates, investiga o que é a justiça tanto no indivíduo quanto na cidade ideal. Dividida em dez livros, a obra articula política, ética, teoria do conhecimento e educação para responder como organizar uma sociedade justa e formar pessoas virtuosas."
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
        nome: "Aristóteles",
        epoca: "384 a.C. – 322 a.C.",
        local: "Estagira, Grécia",
        imagem_F: require('../assets/aristoteles.jpg'),
        conceitos: "Lógica, ética, política, metafísica.",
        obras: [
             {
                id: 1,
                imagem_O: require('../assets/aristotelesetica.jpg'),
                titulo: "Ética a Nicômaco",
                ano_lancamento: "335 - 323 a.C.",
                descricao: "Ética a Nicômaco é a principal obra de Aristóteles sobre moralidade e conduta humana, dividida em dez livros que investigam o que torna uma vida boa e plena. O título vem de Nicômaco, filho do filósofo, associado à organização ou à dedicatória do texto."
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
        nome: "Hannah Arendt",
        epoca: "1906 – 1975",
        local: "Linden-Mitte, Alemanha",
        imagem_F: require('../assets/hannah.jpg'),
        conceitos: "Banalidade do mal, totalitarismo, vita activa.",
       obras: [
             {
                id: 1,
                imagem_O: require('../assets/hannahasorigensdototalitarismo.jpg'),
                titulo: "As Origens do Totalitarismo",
                ano_lancamento: 1951,
                descricao: "Publicado em 1951 por Hannah Arendt, As Origens do Totalitarismo investiga como surgiram e operaram os regimes totalitários do século XX, com foco principal no nazismo alemão e no stalinismo soviético. A obra sustenta que o totalitarismo é um fenômeno político inédito que busca a dominação total e transforma os seres humanos em supérfluos."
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
        nome: "Simone de Beauvoir",
        epoca: "1908 – 1986",
        local: "Paris, França",
        imagem_F: require('../assets/simone2.webp'),
        conceitos: "O Outro, imanência e transcendência, liberdade e responsabilidade, questão feminina.",
       obras: [
             {
                id: 1,
                imagem_O: require('../assets/beauvoirsegundo.jpg'),
                titulo: "O Segundo Sexo",
                ano_lancamento: 1949,
                descricao: "O Segundo Sexo (Le Deuxième Sexe), publicado em 1949 pela filósofa Simone de Beauvoir, é um marco da filosofia existencialista e do feminismo que investiga por que as mulheres são historicamente tratadas como o "Outro" em relação aos homens. A obra parte da ideia central de que a subordinação feminina não é um destino biológico inevitável, mas uma construção social e cultural — sintetizada na famosa frase "Ninguém nasce mulher: torna-se mulher"."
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
        nome: "Ailton Krenak",
        epoca: "1953 – presente",
        local: "Brasil",
        imagem_F: require('../assets/ailton.jpg'),
        conceitos: "Antropologia, ecologia, ancestralidade e resistência indígena, humanidade zumbi.",
        obras: [
             {
                id: 1,
                imagem_O: require('../assets/ailtonideiasparaadiar.jpg'),
                titulo: "Ideias para adiar o fim do mundo",
                ano_lancamento: 2019,
                descricao: "Ideias para adiar o fim do mundo, publicado em 2019 por Ailton Krenak, reúne palestras e entrevistas que criticam a separação entre humanidade e natureza e propõem resistir à destruição ambiental e cultural por meio da diversidade de modos de viver."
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
        style={styles.itemLista}
        onPress = { () =>
            navigation.navigate('Detalhes_filosofos',{
               filosofos: item
            })
        }
      >
        <Image source = {item.imagem_F} style = {styles.listaImg}/>
        <View style={styles.listaDetalhes}>
        <Text style={styles.rotulo}>Nome: <Text style={styles.valor}>{item.nome}</Text></Text>
        <Text style={styles.rotulo}>Época: <Text style={styles.valor}>{item.epoca}</Text></Text>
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
    itemLista: {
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