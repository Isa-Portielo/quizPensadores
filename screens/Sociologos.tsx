import React from 'react';
import {StyleSheet, Text, View, Image, TouchableOpacity, FlatList} from 'react-native';

const sociologos = [
    {
        id: 1,
        nome: "Karl Marx",
        epoca: "1818 – 1883",
        local: "Tréveris, Alemanha",
        imagem_S: require ('../assets/karl2.jpg'),
        conceitos: "Materialismo histórico, luta de classes, alienação.",
         obras: [
            {
                id: 1,
                imagem_O: require('../assets/capitalmarx.webp'),
                titulo: "O Capital",
                ano_lancamento: 1867,
                descricao: `Analisa as leis, contradições e dinâmicas do modo de produção capitalista,
                 abordando temas como exploração do trabalho, mais-valia e acumulação de capital.`
            },
            {
                id: 2,
                imagem_O: require('../assets/manifesto.png'),
                titulo: "Manifesto do Partido Comunista",
                ano_lancamento: 1848,
                descricao: `Escrito em parceria com Friedrich Engels,
                 apresenta uma análise histórica das lutas de classes,
                critica o capitalismo e defende a organização dos trabalhadores.`
            },
            {
                id: 3,
                imagem_O: require('../assets/manuscritosmarx.png'),
                titulo: "Manuscritos Econômico-Filosóficos",
                ano_lancamento: 1844,
                descricao: `Aborda temas como alienação do trabalhador,
                 propriedade privada e as relações entre o ser humano e o trabalho na sociedade capitalista.`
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
                imagem_O: require('../assets/maxeticaprotestanteeoespiritodocapitalismo.webp'),
                titulo: "A Ética Protestante e o Espírito do Capitalismo",
                ano_lancamento: 1905,
                descricao: `Investiga como determinadas crenças religiosas, especialmente
                 do protestantismo ascético, contribuíram para moldar a mentalidade e a 
                 conduta econômica do capitalismo moderno.`
            },
            {
                id: 2,
                imagem_O: require('../assets/economiasociedadeweber.png'),
                titulo: "Economia e Sociedade",
                ano_lancamento: 1922,
                descricao: `Analisa as formas de organização social, as relações de poder, 
                a burocracia e os diferentes tipos de dominação.`
            },
            {
                id: 3,
                imagem_O: require('../assets/politicacomovocacaoweber.png'),
                titulo: "A Política como Vocação",
                ano_lancamento: 1919,
                descricao: `Analisa a política como atividade profissional,
                 discutindo o Estado, o poder, a legitimidade da autoridade e a 
                 responsabilidade ética dos políticos.`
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
                imagem_O: require('../assets/emilesui.webp'),
                titulo: "O Suicídio",
                ano_lancamento: 1897,
                descricao: `Analisa o suicídio como um fato social, investigando como fatores sociais, 
                como a integração e a regulação dos indivíduos na sociedade, influenciam suas taxas.`
            },
            {
                id: 2,
                imagem_O: require('../assets/divisaotrabalho.png'),
                titulo: "Da Divisão do Trabalho Social",
                ano_lancamento: 1893,
                descricao: `Investiga como a divisão do trabalho influencia a 
                organização e a coesão das sociedades, apresentando os conceitos de solidariedade
                 mecânica e solidariedade orgânica.`
            },
             {
                id: 3,
                imagem_O: require('../assets/regrasmetodosociologico.png'),
                titulo: "As Regras do Método Sociológico",
                ano_lancamento: 1895,
                descricao: `Apresenta os princípios metodológicos da sociologia
                 como ciência e explica como estudar os fatos sociais de maneira objetiva e científica.`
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
                imagem_O: require('../assets/foucaltvigiar.webp'),
                titulo: "Vigiar e Punir",
                ano_lancamento: 1975,
                descricao: `Analisa a transformação dos sistemas penais e das 
                formas de controle social no Ocidente, investigando como o poder atua sobre os
                 indivíduos e seus comportamentos.`
            },
            {
                id: 2,
                imagem_O: require('../assets/historialoucura.jpg'),
                titulo: "História da Loucura",
                ano_lancamento: 1961,
                descricao: `Investiga como a sociedade ocidental construiu diferentes 
                concepções sobre a loucura e como os indivíduos considerados loucos passaram a ser
                 tratados e excluídos socialmente.`
            },
            {
                id: 3,
                imagem_O: require('../assets/aspalavras.png'),
                titulo: "As Palavras e as Coisas",
                ano_lancamento: 1966,
                descricao: `Analisa como o conhecimento e as formas de interpretar o mundo se 
                transformaram ao longo da história, mostrando como cada época estabelece diferentes
                 maneiras de pensar e produzir saberes.`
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
                imagem_O: require('../assets/leliaporumfeminismoafrolatinoamericano.avif'),
                titulo: "Por um Feminismo Afro-Latino-Americano",
                ano_lancamento: 2020,
                descricao: `Coletânea de ensaios, intervenções e diálogos produzidos
                 por Lélia Gonzalez entre 1979 e 1994, abordando o feminismo negro, 
                 o racismo e as relações de gênero e raça na América Latina.`
            },
            {
                id: 2,
                imagem_O: require('../assets/lugardenegro.png'),
                titulo: "Lugar de Negro",
                ano_lancamento: 1982,
                descricao: `Escrito em parceria com Carlos Hasenbalg, analisa as relações raciais no Brasil,
                abordando o racismo, a desigualdade social e a posição da população negra na sociedade brasileira.`
            },
             {
                id: 3,
                imagem_O: require('../assets/festas.png'),
                titulo: "Festas Populares no Brasil",
                ano_lancamento: 1987,
                descricao: `Aborda as manifestações culturais populares brasileiras, 
                destacando a diversidade cultural e a influência das tradições afro-brasileiras
                 na formação da identidade nacional.`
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
                imagem_O: require('../assets/baumanmodernidadeliquida.jpg'),
                titulo: "Modernidade Líquida",
                ano_lancamento: 2000,
                descricao: `Analisa a transição da sociedade contemporânea de um estado sólido e
                previsível para um estado líquido, marcado pela fluidez, incerteza e rápidas transformações.`
            },
             {
                id: 2,
                imagem_O: require('../assets/globalizacao.png'),
                titulo: "Globalização: As Consequências Humanas",
                ano_lancamento: 1998,
                descricao: `Investiga os impactos da globalização na sociedade, abordando as desigualdades
                 sociais, a mobilidade e as diferenças entre grupos.`
            },
            {
                id: 3,
                imagem_O: require('../assets/consumo.png'),
                titulo: "Vida para Consumo",
                ano_lancamento: 2007,
                descricao: `Analisa como a sociedade contemporânea é organizada em torno do consumo e 
                como a lógica do mercado influencia a construção das identidades e das relações sociais.`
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