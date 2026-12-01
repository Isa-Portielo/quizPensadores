import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet} from 'react-native';
import * as SQLite from 'expo-sqlite';
import { usuarioService, Usuario } from '../data/database';

export default function Cadastro({banco, onCadastro, voltarLogin}: {
    banco: SQLite.SQLiteDatabase;
    onCadastro: (usuario: Usuario) => void;
    voltarLogin: () => void;
}) {

    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    async function cadastrar() {
        if (nome === '' || email === '' || senha === '') {
            Alert.alert('Atenção', 'Preencha todos os campos.');
            return;
        }

        const usuarioExistente = await usuarioService.getByEmail( banco, email);
        if (usuarioExistente) {
            Alert.alert('Atenção', 'Este e-mail já está cadastrado.');
        } 
        else {
            await usuarioService.create(banco, nome, email, senha);
            const novoUsuario = await usuarioService.login( banco, email, senha);
            if (novoUsuario) {
                Alert.alert('Sucesso', 'Cadastro realizado!');
                onCadastro(novoUsuario);
            }
        }
    }

    return (
        <View style={styles.container}>

            <Text style={styles.titulo}>Cadastro</Text>

            <Text style={styles.rotulo}>Nome</Text>

            <TextInput style={styles.input} placeholder="Digite seu nome" value={nome} onChangeText={setNome} />

            <Text style={styles.rotulo}>E-mail</Text>

            <TextInput style={styles.input} placeholder="Digite seu e-mail" value={email} onChangeText={setEmail}/>

            <Text style={styles.rotulo}>Senha</Text>

            <TextInput style={styles.input} placeholder="Crie uma senha" value={senha} onChangeText={setSenha} secureTextEntry/>

            <TouchableOpacity style={styles.botao} onPress={cadastrar}>
                <Text style={styles.textoBotao}>Cadastrar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={voltarLogin}>
                <Text style={styles.link}>
                    Já possui uma conta? Faça login
                </Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 28,
        paddingVertical: 36,
        backgroundColor: '#FFF6D8',
    },
    titulo: {
        marginBottom: 30,
        color: '#49382D',
        fontSize: 30,
        fontWeight: '700',
        textAlign: 'center',
    },
    rotulo: {
        marginBottom: 8,
        color: '#C95118',
        fontSize: 14,
        fontWeight: '600',
    },
    input: {
        minHeight: 50,
        marginBottom: 18,
        paddingHorizontal: 16,
        borderWidth: 1,
        borderColor: '#EBC64F',
        borderRadius: 12,
        backgroundColor: '#FFFEFA',
        color: '#49382D',
        fontSize: 16,
    },
    botao: {
        minHeight: 52,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 6,
        borderRadius: 12,
        backgroundColor: '#E16B2D',
    },
    textoBotao: {
        color: '#FFFCF5',
        fontSize: 16,
        fontWeight: '700',
    },
    link: {
        marginTop: 22,
        color: '#C95118',
        fontSize: 14,
        fontWeight: '600',
        textAlign: 'center',
    },
});