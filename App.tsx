
import React, { useState, useEffect } from "react";
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Text, Alert, StyleSheet } from 'react-native';
import * as SQLite from 'expo-sqlite';
import { setupDatabase, Usuario } from './data/database';

import Detalhes_Filosofos from './screens/Detalhes_Filosofos';
import Detalhes_Sociologos from './screens/Detalhes_Sociologos';
import Obras from './screens/Obras';
import Login from './screens/Login';
import Cadastro from './screens/Cadastro';

import Home from './screens/Home';
import Filosofos from './screens/Filosofos';
import Sociologos from './screens/Sociologos';
import Comentarios from './screens/Comentarios';



const Tab = createBottomTabNavigator();


export default function App() {
const [banco, setBanco] = useState<SQLite.SQLiteDatabase | null>(null);

    const [usuarioLogado, setUsuarioLogado] = useState<Usuario | null>(null);

    const [telaAcesso, setTelaAcesso] = useState('login');

   useEffect(() => {
    async function iniciarBanco() {
        const db = await setupDatabase();
        setBanco(db);
    }

    iniciarBanco();
}, []);

    if (!banco) {
        return <Text style={styles.loading}>Carregando...</Text>;
    }

    if (!usuarioLogado) {

        if (telaAcesso === 'login') {
            return (
                <Login
                    banco={banco}
                    onLogin={setUsuarioLogado}
                    irCadastro={() => setTelaAcesso('cadastro')}
                />
            );
        }

        return (
            <Cadastro
                banco={banco}
                onCadastro={setUsuarioLogado}
                voltarLogin={() => setTelaAcesso('login')}
            />
        );
    }
  return (
    <NavigationContainer>
        <Tab.Navigator
        backBehavior="history"
        screenOptions={({route}) => ({
          tabBarIcon: ({ color, size }) => {
            const icons = {
              Home: 'pin-outline',
              Filosofos: 'bulb-outline',
              Sociologos: 'people-outline',
              Comentarios: 'chatbubble-ellipses-outline'
            };

            return <Ionicons name={icons[route.name]} size={size + 4} color={color} />;
          },
          tabBarActiveTintColor: '#E16B2D',
          tabBarInactiveTintColor: '#D1A000',
          tabBarItemStyle: styles.tabBarItem,
          tabBarLabelStyle: styles.tabBarLabel,
          tabBarLabelPosition: 'below-icon',
          headerShown: false
        })}
      >
        
        <Tab.Screen name="Home" component={Home} />
        <Tab.Screen name="Filosofos" component={Filosofos} />
        <Tab.Screen name="Sociologos" component={Sociologos}/>
        <Tab.Screen name="Comentarios">{() => <Comentarios banco={banco} usuario={usuarioLogado} />}</Tab.Screen>
        <Tab.Screen name="Detalhes_filosofos" component={Detalhes_Filosofos}
          options={{ tabBarButton: () => null, tabBarIcon: () => null, tabBarItemStyle: { display: 'none' } }}
        />
        <Tab.Screen name="Detalhes_Sociologos"  component={Detalhes_Sociologos}
          options={{ tabBarButton: () => null, tabBarIcon: () => null, tabBarItemStyle: { display: 'none' } }}
        />
        <Tab.Screen name="Obras"  component={Obras}
          options={{ tabBarButton: () => null, tabBarIcon: () => null, tabBarItemStyle: { display: 'none' } }}
        />
      </Tab.Navigator>
   </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    backgroundColor: '#FFF6D8',
    color: '#49382D',
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 16,
  },
  tabBarItem: {
    flex: 1,
    minWidth: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBarLabel: {
    width: '100%',
    marginTop: 2,
    fontSize: 12,
    lineHeight: 15,
    fontWeight: '600',
    textAlign: 'center',
    includeFontPadding: false,
    marginRight: 0,
  },
});
