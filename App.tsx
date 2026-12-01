
import React, { useState, useEffect } from "react";
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, Alert, Image } from 'react-native';
import * as SQLite from 'expo-sqlite';
import * as ImagePicker from 'expo-image-picker'; 
import { setupDatabase, dbService, Tarefa } from './data/database';

import Home from './screens/Home';
import Filosofos from './screens/Filosofos';
import Sociologos from './screens/Sociologos';

const Tab = createBottomTabNavigator();


export default function App() {

  return (
    <NavigationContainer>
        <Tab.Navigator
        screenOptions={({route}) => ({
          tabBarIcon: ({ color, size }) => {
            const icons = {
              Home: 'pin-outline',
              Filosofos: 'brain-outline',
              Sociologos: 'people-outline'
            };

            return <Ionicons name={icons[route.name]} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#da6b10',
          tabBarInactiveTintColor: '#f0c654',
          headerShown: false
        })}
      >
        
        <Tab.Screen name="Home" component={Home} />
        <Tab.Screen name="Filosofos" component={Filosofos} />
        <Tab.Screen name="Sociologos" component={Sociologos}/>
      </Tab.Navigator>
   </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
