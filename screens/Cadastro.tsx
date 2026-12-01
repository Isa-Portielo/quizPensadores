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

            <Text style={styles.textoF}>Nome</Text>

            <TextInput style={styles.input} placeholder="Digite seu nome" value={nome} onChangeText={setNome} />

            <Text style={styles.textoF}>E-mail</Text>

            <TextInput style={styles.input} placeholder="Digite seu e-mail" value={email} onChangeText={setEmail}/>

            <Text style={styles.textoF}>Senha</Text>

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