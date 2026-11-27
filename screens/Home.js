
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";


export default function Home ({navigation}) {
    return(
        <View style ={styles.container}>
            <Text style={styles.nome}>
                Filosofos e Sociologos
            </Text>
            <Text style={styles.texto}>
                Conheça alguns filosofos e sociologos classicos e modernos/contemporaneos,
                 e saiba mais sobre suas ideias e pensamentos.
            </Text>
        </View>
    )
}




import React from "react";

import { NavigationContainer} from "@react-navigation/native";
import { createDrawerNavigator} from "@react-navigation/drawer";
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';

import Home from "./Screens/Home";
import Filosofos from "./Screens/Filosofos";
import Detalhes_Filosofos from "./Screens/Detalhes_Filosofos";
import Sociologos from "./Screens/Sociologos";
import Detalhes_Sociologos from "./Screens/Detalhes_Sociologos";
import Login from "./Screens/Login";

const Tab = createBottomTabNavigator();

export default function App(){
  return (
  <NavigationContainer>
    <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            const icons = {
              Inicio: 'home-outline',
              Filosofos: 'filo-outline',
              Sociologos: 'socio-outline'
            };

            return <Ionicons name={icons[route.name]} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#da6b10',
          tabBarInactiveTintColor: '#f0c654',
          headerShown: false
        })}
      >
        <Tab.Screen name="Inicio" component={Inicio} />
        <Tab.Screen name="Filosofos" component={Filosofos} />
        <Tab.Screen name="Sociologos" component={Sociologos}/>
      </Tab.Navigator>

   </NavigationContainer>
  )
}