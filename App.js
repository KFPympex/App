// App.js
import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { View, Button, StyleSheet, Text } from 'react-native';
import GameList from './components/GameList';
import GameForm from './components/GameForm';

// Crea un navegador tipo cajón
const Drawer = createDrawerNavigator();

// Pantalla con la lista de juegos o el formulario.
// Va fuera de App: si se declara dentro, React la crea de nuevo en cada cambio y se pierde lo escrito.
const GameListScreen = () => {
  // Juego en edición; null al agregar uno nuevo
  const [editingGame, setEditingGame] = useState(null);
  // Mostrar u ocultar el formulario
  const [showForm, setShowForm] = useState(false);

  const openForm = (game) => {
    setEditingGame(game);
    setShowForm(true);
  };

  const closeForm = () => {
    setEditingGame(null);
    setShowForm(false);
  };

  return (
    <View style={styles.container}>
      {showForm ? (
        <GameForm gameToEdit={editingGame} onSave={closeForm} onCancel={closeForm} />
      ) : (
        <>
          <Text style={styles.title}>Lista de Videojuegos</Text>
          <Button title="Agregar Nuevo Juego" onPress={() => openForm(null)} color="#007BFF" />
          <GameList onEdit={openForm} />
        </>
      )}
    </View>
  );
};

const App = () => {
  // Configuración de la navegación
  return (
    <NavigationContainer>
      <Drawer.Navigator
        initialRouteName="Inicio" 
        screenOptions={{
          // Color del texto en el encabezado
          headerTintColor: '#fff', 
          // Estilo del encabezado
          headerStyle: { backgroundColor: '#007BFF' }, 
        }}
      >
        <Drawer.Screen name="Inicio" component={GameListScreen} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
};

// Estilos de la aplicación
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f4f4f4',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
});

export default App; 
