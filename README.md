# TaskFlow — Aplicación móvil de gestión de tareas

**TaskFlow** es una aplicación móvil de gestión de tareas desarrollada con **React Native, Expo y TypeScript**. Permite a los usuarios registrarse, iniciar sesión, crear y administrar sus tareas, consultar sus detalles y personalizar su perfil mediante una fotografía.

La aplicación utiliza **Firebase Authentication** para la autenticación de usuarios y **Cloud Firestore** como base de datos en la nube. Además, incorpora **Redux Toolkit** para la gestión del estado global y la sincronización de las tareas entre Firestore y la interfaz.

---

Para la entrega final, se proporciona la URL de descarga directa de la APK de la app en funcionamiento. La información sensible sobre la configuración de firestore se encuentra cargada en EAS. Link de instalación:
https://expo.dev/accounts/arielsaidman/projects/taskflow/builds/f33d3f5e-5933-4221-83a8-a98c8fae8330



## Funcionalidades

### 1. Autenticación de usuarios

- Registro de nuevos usuarios mediante Firebase Authentication.
- Inicio y cierre de sesión.
- Persistencia de la sesión del usuario.
- Identificación de cada usuario mediante su UID de Firebase.
- Acceso a las tareas asociadas a la cuenta autenticada.

### 2. Gestión de tareas

- Creación de nuevas tareas.
- Visualización de tareas mediante `FlatList`.
- Consulta del detalle de cada tarea.
- Modificación del estado de una tarea: pendiente o completada.
- Eliminación de tareas.
- Filtrado de tareas por estado:
  - Todas.
  - Pendientes.
  - Completadas.
- Selección de categorías: Trabajo, Estudio y Personal.
- Validación del título (mínimo 5 caracteres).
- Validación de la descripción (mínimo 10 caracteres).
- Visualización de un estado vacío cuando no hay tareas disponibles.

### 3. Persistencia y sincronización con Firebase

- Almacenamiento de tareas en Cloud Firestore.
- Asociación de cada tarea al UID del usuario que la creó.
- Recuperación de las tareas correspondientes al usuario autenticado.
- Actualización automática del estado global de Redux cuando Firestore detecta cambios.
- Separación de los datos de cada usuario mediante consultas filtradas por UID.
- Reglas de seguridad de Firestore para restringir el acceso a los datos.

**Firestore funciona como fuente principal de datos, mientras que Redux mantiene una representación del estado de las tareas para utilizarla en la interfaz.**

### 4. Perfil de usuario

- Visualización de la información del usuario autenticado.
- Selección de una fotografía desde la galería mediante `expo-image-picker`.
- Almacenamiento de la imagen de perfil en Firestore.
- Recuperación de la fotografía al iniciar sesión nuevamente.
- Actualización del estado global del perfil mediante Redux.
- Cierre de sesión desde la pantalla de perfil.

### 5. Navegación

La aplicación utiliza **React Navigation** para organizar las diferentes pantallas.

**Bottom Tab Navigator**

- **Inicio:** acceso al listado y gestión de tareas.
- **Perfil:** acceso a la información y configuración del perfil del usuario.

**Native Stack Navigator**

- **TaskList:** pantalla principal con el listado de tareas.
- **TaskDetail:** visualización de la información detallada de una tarea.
- **TaskForm:** formulario para crear nuevas tareas.

### 5. Capturas de pantallas
Incluye pantallas de autenticación para el registro y el inicio de sesión, el perfil del usuario, la listas de tareas, y el detalle de cada tarea.
Las capturas se encuentran en la carpeta ScreenhotApp, dentro de la carpeta assets

---

## 🛠️ Tecnologías utilizadas

|      Tecnología             |             Uso                      |
|      ---                    |             ---                  |
| **React Native**            | Desarrollo de la interfaz móvil. |
| **Expo**                    | Entorno de desarrollo y ejecución de la aplicación. |
| **TypeScript**              | Tipado estático y organización del código. |
| **Firebase Authentication** | Registro, inicio y cierre de sesión. |
| **Cloud Firestore**         | Almacenamiento y sincronización de datos. |
| **Redux Toolkit**           | Gestión del estado global de la aplicación. |
| **React Redux**             | Integración de Redux con React Native. |
| **React Navigation**        | Navegación entre pantallas. |
| **Expo Image Picker**       | Selección de fotografías desde la galería. |
| **AsyncStorage**            | Persistencia local de la sesión cuando se utiliza en la configuración de autenticación. |
| **StyleSheet**              | Definición de estilos de los componentes. |
| **Ionicons **               | Iconografía de la interfaz. |

---

##  Estructura del proyecto

El proyecto está organizado de manera modular, separando componentes reutilizables, pantallas, navegación, servicios de Firebase y gestión del estado global.

```text
taskflow/
├── src/
│   ├── components/
│   │   └── TaskForm.tsx
│   │
│   ├── config/
│   │   └── firebase.ts
│   │
│   ├── constants/
│   │   ├── theme.ts
│   │   └── types.ts
│   │
│   ├── navigation/
│   │   ├── AppNavigator.tsx
│   │   ├── AuthStack.tsx
│   │   ├── RootNavigator.tsx
│   │   └── TasksStack.tsx
│   │
│   ├── screens/
│   │   ├── HomeScreen.tsx
│   │   ├── LoginScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   ├── RegisterScreen.tsx
│   │   └── TaskDetailScreen.tsx
│   │
│   ├── services/
│   │   ├── taskService.ts
│   │   └── userService.ts
│   │
│   └── store/
│       ├── slices/
│       │   ├── authSlice.ts
│       │   └── tasksSlice.ts
│       ├── hooks.ts
│       └── store.ts
│
├── App.tsx
├── app.json
├── package.json
├── package-lock.json
├── tsconfig.json
├── .gitignore
└── README.md
```

### Organización de los módulos

- **components/**: componentes reutilizables de la interfaz.
- **config/**: configuración e inicialización de Firebase.
- **constants/**: tipos de datos y configuración visual compartida.
- **navigation/**: configuración de los navegadores y las rutas.
- **screens/**: pantallas principales de la aplicación.
- **services/**: operaciones de lectura, escritura y sincronización con Firestore.
- **store/**: configuración de Redux Toolkit, slices y hooks tipados.

---

## 🔄 Gestión del estado global

La aplicación utiliza **Redux Toolkit** para administrar dos áreas principales:

### Auth Slice

- Mantiene la información del usuario autenticado.
- Gestiona el estado de inicialización de la autenticación.
- Almacena la información de la fotografía de perfil.

### Tasks Slice

- Mantiene la lista de tareas.
- Administra el filtro seleccionado.
- Recibe las tareas recuperadas desde Firestore mediante la acción `setTasks`.

La sincronización se realiza mediante un listener de Firestore (`onSnapshot`). Cada modificación detectada en la base de datos actualiza automáticamente el estado de Redux.

---

##  Servicios de Firebase

La lógica de comunicación con Firebase se encuentra separada de las pantallas.

### taskService.ts

Contiene las operaciones relacionadas con las tareas:

- `createTaskInFirestore`: crea una tarea.
- `toggleTaskInFirestore`: modifica el estado de una tarea.
- `deleteTaskInFirestore`: elimina una tarea.
- `subscribeToUserTasks`: escucha en tiempo real las tareas correspondientes al usuario autenticado.

### userService.ts

Contiene las operaciones relacionadas con el perfil:

- `saveUserAvatar`: almacena la fotografía del usuario.
- `getUserAvatar`: recupera la fotografía almacenada.

---

## Instalación y ejecución

### Requisitos previos

- Node.js y npm.
- Expo Go en un dispositivo Android o iOS, o un emulador compatible.
- Una cuenta de Firebase con un proyecto configurado.

### 1. Clonar el repositorio

```bash
git clone https://github.com/arielmsaidman/DesarroloDeAplicaciones.git
```

### 2. Ingresar al directorio del proyecto

```bash
cd DesarroloDeAplicaciones/Clase8
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Configurar Firebase

Crear o utilizar un proyecto en Firebase y habilitar:

- **Firebase Authentication**, con el proveedor de correo electrónico y contraseña.
- **Cloud Firestore**.

Configurar las credenciales del proyecto en `src/config/firebase.ts`.

Configurar también las reglas de seguridad de Firestore para restringir el acceso a los datos de cada usuario.

### 5. Iniciar la aplicación

```bash
npx expo start
```

Para limpiar la caché de Metro:

```bash
npx expo start -c
```

Una vez iniciado Expo, se puede escanear el código QR con Expo Go o ejecutar la aplicación en un emulador.

---

##  Seguridad y privacidad

TaskFlow utiliza Firebase Authentication para identificar a los usuarios y las reglas de seguridad de Cloud Firestore para controlar el acceso a los documentos.

Cada tarea almacena el UID de su propietario. Las consultas recuperan únicamente las tareas asociadas al usuario autenticado.

De esta manera, los datos de cada cuenta se mantienen separados y el acceso a los documentos queda sujeto a las reglas definidas en Firestore.

---

##  Objetivos del proyecto

El desarrollo de TaskFlow permitió integrar diferentes herramientas y conceptos del desarrollo móvil:

- Construcción de interfaces con React Native.
- Desarrollo con TypeScript.
- Creación de componentes reutilizables.
- Navegación mediante Stack y Bottom Tabs.
- Gestión de usuarios con Firebase Authentication.
- Persistencia de información en Cloud Firestore.
- Sincronización de datos en tiempo real.
- Gestión del estado global con Redux Toolkit.
- Integración de funcionalidades nativas mediante Expo.

---

## Autor

**Ariel Matías Saidman**

Proyecto académico desarrollado como parte de la formación en desarrollo de aplicaciones móviles.