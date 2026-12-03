import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, FlatList} from 'react-native';
import * as SQLite from 'expo-sqlite';
import { dbService, Comentario, Usuario } from '../data/database';

export default function Comentarios({banco, usuario}: {
    banco: SQLite.SQLiteDatabase;
    usuario: Usuario;
}) {

    const [nota, setNota] = useState('');
    const [descricao, setDescricao] = useState('');
    const [listaComentarios, setListaComentarios] = useState<Comentario[]>([]);
    const [idEditando, setIdEditando] = useState<number | null>(null);

    useEffect(() => {
        carregarComentarios();
    }, []);

    async function carregarComentarios() {
        const dados = await dbService.getALL(banco);
        setListaComentarios(dados);
    }

    async function salvarComentario() {
        if (nota === '' || descricao === '') {
            Alert.alert('Atenção', 'Preencha todos os campos.');
            return;
        }
        if (!Number.isInteger(Number(nota)) || Number(nota) < 1 || Number(nota) > 5) {
        Alert.alert('Atenção', 'A nota deve ser de 1 a 5.');
        return;
       }

        if (idEditando === null) {
            await dbService.create(
                banco,
                Number(nota),
                descricao,
                usuario.id
            );

            Alert.alert('Sucesso', 'Comentário cadastrado!');
        } 
        else {
            await dbService.update(
                banco,
                 idEditando,
                Number(nota),
                descricao,
                usuario.id
            );

            Alert.alert('Sucesso', 'Comentário atualizado!');
        }

        setNota('');
        setDescricao('');
        setIdEditando(null);

        carregarComentarios();
    }

    function editarComentario(item: Comentario) {
        setNota(item.nota.toString());
        setDescricao(item.descricao);
        setIdEditando(item.id);
    }

    async function excluirComentario(id: number) {
        await dbService.delete(banco, id);
        carregarComentarios();
    }

    function cancelarEdicao() {
        setNota('');
        setDescricao('');
        setIdEditando(null);
    }

    return (
        <View style={styles.container}>

            <Text style={styles.titulo}>Comentários</Text>

            <Text style={styles.texto}>Nota (1 a 5)</Text>

            <TextInput style={styles.input} placeholder="Digite uma nota de 1 a 5 para algum pensador" value={nota} onChangeText={setNota}/>

            <Text style={styles.texto}>Descrição</Text>

            <TextInput style={styles.inputDescricao} placeholder="Digite seu comentário" value={descricao} onChangeText={setDescricao} multiline/>

            <TouchableOpacity style={styles.botao} onPress={salvarComentario}>
                <Text style={styles.textoBotao}>
                    {idEditando === null ? 'Cadastrar comentário' : 'Salvar alterações'}
                </Text>
            </TouchableOpacity>

            {idEditando !== null && (
                <TouchableOpacity style={styles.botaoCancelar} onPress={cancelarEdicao}>
                    <Text style={styles.textoBotao}>Cancelar edição</Text>
                </TouchableOpacity>
            )}

            <Text style={styles.subtitulo}>Comentários cadastrados</Text>

            <FlatList
                data={listaComentarios}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.cartao}>

                        <Text style={styles.nomeUsuario}>
                            {item.usuario_nome}
                        </Text>

                        <Text style={styles.nota}>
                            Nota: {item.nota}/5
                        </Text>

                        <Text style={styles.descricao}>
                            {item.descricao}
                        </Text>

                        <View style={styles.botoes}>

                            <TouchableOpacity
                                style={styles.botaoEditar}
                                onPress={() => editarComentario(item)}
                            >
                                <Text style={styles.textoBotao}>Editar</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.botaoExcluir}
                                onPress={() => excluirComentario(item.id)}
                            >
                                <Text style={styles.textoBotao}>Excluir</Text>
                            </TouchableOpacity>

                        </View>

                    </View>
                )}
            />

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 22,
        paddingTop: 28,
        backgroundColor: '#FFF6D8',
    },
    titulo: {
        marginBottom: 20,
        color: '#49382D',
        fontSize: 28,
        fontWeight: '700',
    },
    texto: {
        marginBottom: 8,
        color: '#C95118',
        fontSize: 14,
        fontWeight: '600',
    },
    input: {
        minHeight: 48,
        marginBottom: 16,
        paddingHorizontal: 14,
        borderWidth: 1,
        borderColor: '#EBC64F',
        borderRadius: 11,
        backgroundColor: '#FFFEFA',
        color: '#49382D',
        fontSize: 15,
    },
    inputDescricao: {
        minHeight: 88,
        marginBottom: 16,
        paddingHorizontal: 14,
        paddingTop: 12,
        borderWidth: 1,
        borderColor: '#EBC64F',
        borderRadius: 11,
        backgroundColor: '#FFFEFA',
        color: '#49382D',
        fontSize: 15,
        textAlignVertical: 'top',
    },
    botao: {
        minHeight: 48,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 10,
        borderRadius: 11,
        backgroundColor: '#E16B2D',
    },
    botaoCancelar: {
        minHeight: 46,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#E6AD28',
        borderRadius: 11,
        backgroundColor: '#FFF0B8',
    },
    textoBotao: {
        color: '#FFFCF5',
        fontSize: 14,
        fontWeight: '700',
    },
    subtitulo: {
        marginTop: 14,
        marginBottom: 12,
        color: '#49382D',
        fontSize: 18,
        fontWeight: '700',
    },
    cartao: {
        marginBottom: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: '#F0C34A',
        borderRadius: 12,
        backgroundColor: '#FFFEFA',
    },
    nomeUsuario: {
        marginBottom: 6,
        color: '#49382D',
        fontSize: 14,
        fontWeight: '700',
    },
    nota: {
        marginBottom: 8,
        color: '#C95118',
        fontSize: 15,
        fontWeight: '700',
    },
    descricao: {
        color: '#59483B',
        fontSize: 15,
        lineHeight: 22,
    },
    botoes: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 14,
    },
    botaoEditar: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 40,
        borderRadius: 9,
        backgroundColor: '#E5B52A',
    },
    botaoExcluir: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 40,
        borderRadius: 9,
        backgroundColor: '#9F5140',
    },
});