import React, { useState } from 'react';
import {View, Text, TextInput, TouchableOpacity, Alert, StyleSheet} from 'react-native';
import * as SQLite from 'expo-sqlite';
import { usuarioService, Usuario } from '../data/database';

export default function Login({banco, onLogin, irCadastro}: {
    banco: SQLite.SQLiteDatabase;
    onLogin: (usuario: Usuario) => void;
    irCadastro: () => void;
}) {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    async function entrar() {

        if (email === '' || senha === '') {
            Alert.alert('Atenção', 'Preencha todos os campos.');
            return;
        }

        const usuario = await usuarioService.login( banco, email, senha);
        if (usuario) {
            onLogin(usuario);
        } 
        else {
            Alert.alert('Erro', 'E-mail ou senha incorretos.');
        }
    }

    return (
        <View style={styles.container}>

            <Text style={styles.titulo}>Login</Text>

            <TextInput style={styles.input} placeholder="E-mail" value={email} onChangeText={setEmail} />

            <TextInput style={styles.input} placeholder="Senha" value={senha} onChangeText={setSenha} secureTextEntry/>

            <TouchableOpacity style={styles.botao} onPress={entrar}>
                <Text style={styles.textoBotao}>Entrar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={irCadastro}>
                <Text style={styles.link}>Cadastre-se</Text>
            </TouchableOpacity>
        </View>
    );
}
