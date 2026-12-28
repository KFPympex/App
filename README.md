# 🎮 Video Game List App

Una aplicación de React Native para gestionar una lista de videojuegos. Permite agregar, editar y visualizar juegos en un formato fácil de usar.

## 📚 Tabla de Contenidos

- [Características](#características)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Instalación](#instalación)
- [Uso](#uso)
- [Contribuciones](#contribuciones)
- [Licencia](#licencia)

## 🌟 Características

- Agregar nuevos videojuegos a la lista.
- Editar información de videojuegos existentes.
- Navegación sencilla a través de un menú tipo cajón.
- Interfaz intuitiva y atractiva.

## 🔧 Tecnologías Utilizadas

- **React Native**: Para construir la interfaz móvil.
- **React Navigation**: Para manejar la navegación entre pantallas.
- **JavaScript**: Lenguaje de programación utilizado.

## ⚙️ Instalación

La app necesita un servidor con la API de videojuegos (`GET`, `POST`, `PUT` y `DELETE` en `/videogames`), como el del
repositorio `api_app`. Cada juego tiene `id`, `name`, `description`, `photo` y `video`.

1. Clona el repositorio e instala las dependencias: `npm install`.
2. Copia `.env.example` como `.env` y escribe en `EXPO_PUBLIC_API_URL` la dirección del servidor.
3. Inicia la aplicación con `npm start` y ábrela en Expo Go o en un simulador. El celular y la computadora deben estar en
   la misma red.

## 📂 Estructura

| Archivo | Qué es |
| -- | -- |
| `App.js` | Navegación y pantalla principal |
| `components/GameList.js` | Lista con las acciones editar, eliminar y ver video |
| `components/GameForm.js` | Formulario para agregar y editar |
| `components/api.js` | Conexión con el servidor |

## 🚀 Uso

- Al iniciar la aplicación, verás una lista de videojuegos.
- Puedes agregar un nuevo videojuego presionando el botón "Agregar Nuevo Juego".
- Para editar un videojuego, selecciona el juego de la lista y modifica los detalles en el formulario que aparecerá.

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Si deseas contribuir a este proyecto, por favor sigue estos pasos:

1. Haz un fork del repositorio.
2. Crea una nueva rama para tu característica o corrección.
3. Realiza tus cambios y asegúrate de que todo funcione correctamente.
4. Envía tus cambios de vuelta al repositorio original a través de un pull request.

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Para más detalles, consulta el archivo [LICENSE](LICENSE).
