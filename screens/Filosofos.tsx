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
                descricao: "A República, escrita por Platão em forma de diálogo protagonizado por Sócrates, investiga o que é a justiça tanto no indivíduo quanto na cidade ideal. Dividida em dez livros, a obra articula política, ética, teoria do conhecimento e educação para responder como organizar uma sociedade justa e formar pessoas virtuosas."
            },
            {
                id: 2,
                imagem_O: require('../assets/plataobanquete.jpg'),
                titulo: "O Banquete",
                ano_lancamento: "385 a.C. - 370 a.C.",
                descricao: "O Banquete é um diálogo filosófico que acompanha uma série de discursos sobre a natureza do amor (Eros) durante uma festa na casa do poeta Agatão, em Atenas. A história é narrada em segunda mão por Apolodoro, que relembra um evento ocorrido anos antes."
            },
            {
                id: 3,
                imagem_O: require('../assets/plataofedon.jpg'),
                titulo: "Fédon",
                ano_lancamento: "387 a.C.",
                descricao: "Fédon (também conhecido como Sobre a alma), escrito por Platão, é um diálogo filosófico que acompanha as últimas horas de Sócrates na prisão de Atenas antes de beber cicuta, concentrando-se na imortalidade da alma e na postura do filósofo diante da morte."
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
                imagem_O: require('../assets/aristotelespolitica.jpg'),
                titulo: "Política",
                ano_lancamento: "335 a.C. - 323 a.C.",
                descricao: "A Política, escrita por Aristóteles, é um tratado fundamental de filosofia política que investiga como organizar a cidade (pólis) para alcançar o bem comum e a felicidade dos cidadãos. Para ele, a política é a extensão prática da ética: enquanto a ética foca no bem individual, a cidade existe para tornar possível uma vida virtuosa e autossuficiente em coletividade."
            },
            {
                id: 3,
                imagem_O: require('../assets/aristotelespoetica.jpg'),
                titulo: "Poética",
                ano_lancamento: "335 a.C - 323 a.C.",
                descricao: "A Poética, escrita por Aristóteles, é um tratado fundamental sobre a criação poética e a teoria literária, com foco principal na tragédia grega e na epopeia. Em vez de condenar a arte como cópia imperfeita da realidade — como fazia Platão —, Aristóteles a vê como uma forma criativa de conhecimento e emoção."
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
                imagem_O: require('../assets/hannaheichmann.jpg'),
                titulo: "Eichmann em Jerusalém",
                ano_lancamento: 1963,
                descricao: "Eichmann em Jerusalém: Um relato sobre a banalidade do mal (1963), da filósofa Hannah Arendt, analisa o julgamento do oficial nazista Adolf Eichmann em Jerusalém em 1961 e apresenta o conceito da banalidade do mal. O livro nasceu da cobertura de Arendt para a revista The New Yorker."
            },
            {
                id: 3,
                imagem_O: require('../assets/hannahcondicaohumana.jpg'),
                titulo: "A Condição Humana",
                ano_lancamento: 1958,
                descricao: "A Condição Humana (The Human Condition), publicado em 1958 pela filósofa Hannah Arendt, é uma análise filosófica e política sobre o que significa viver em sociedade e como a modernidade transformou a experiência humana."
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
                imagem_O: require('../assets/beauvoirconvidada.jpg'),
                titulo: "A convidada",
                ano_lancamento: 1943,
                descricao: "A convidada (L'Invitée), primeiro romance de Simone de Beauvoir (publicado em 1943), acompanha o triângulo afetivo entre os intelectuais Françoise Miquel, Pierre Labrousse e a jovem Xavière na Paris dos anos que antecedem a Segunda Guerra Mundial."
            },
            {
                id: 3,
                imagem_O: require('../assets/beauvoirmandarins.webp'),
                titulo: "Os mandarins",
                ano_lancamento: 1954,
                descricao: "Os Mandarins (Les Mandarins) é um romance existencialista de Simone de Beauvoir publicado em 1954 e vencedor do Prêmio Goncourt, que acompanha um grupo de intelectuais de esquerda na França do pós-Segunda Guerra Mundial (entre 1944 e o fim dos anos 1940)."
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
                imagem_O: require('../assets/ailtonfuturo.webp'),
                titulo: "Futuro Ancestral",
                ano_lancamento: 2022,
                descricao: "Futuro Ancestral, de Ailton Krenak (publicado no Brasil pela Companhia das Letras em 2022, com 128 páginas e organização de Rita Carelli), reúne cinco textos escritos entre 2020 e 2021 que defendem que o futuro só é possível se reconectado aos saberes ancestrais e aos modos de vida indígenas."
            },
            {
                id: 3,
                imagem_O: require('../assets/ailtonvida.png'),
                titulo: "A Vida Não É Útil",
                ano_lancamento: 2020,
                descricao: "A Vida Não É Útil (2020), de Ailton Krenak e publicado pela Companhia das Letras, reúne cinco textos adaptados de palestras, entrevistas e lives feitas entre 2017 e 2020 para criticar o utilitarismo capitalista, o consumismo e a destruição ambiental"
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