# GameExplorerFirebase

Aplicación móvil de exploración de videojuegos desarrollada con **NativeScript, Angular y TypeScript**, que integra Firebase, notificaciones push, cámara, uso compartido de contenido, Google Maps y pruebas unitarias con Jasmine y Karma.

## Descripción del proyecto

GameExplorerFirebase permite explorar videojuegos, consultar información, administrar favoritos y mantener una lista de lectura. Además, incorpora funcionalidades nativas del dispositivo y servicios de Google para ampliar la experiencia de usuario.

## Tecnologías utilizadas

- NativeScript
- Angular
- TypeScript
- Firebase
- Firebase Cloud Messaging (FCM)
- NgRx
- Google Maps
- Jasmine
- Karma
- Karma JUnit Reporter

## Funcionalidades implementadas

### 1. Firebase y notificaciones push

- Inicialización de Firebase en la aplicación.
- Registro del dispositivo para recibir notificaciones.
- Solicitud de permisos de notificaciones.
- Obtención del token de Firebase Cloud Messaging (FCM).
- Visualización del token en la consola para identificar el dispositivo.
- Recepción de notificaciones mediante Firebase Cloud Messaging.
- Visualización de un Toast cuando llega una notificación.

### 2. Compartir contenido

Integración del plugin `@nativescript/social-share` para:

- Compartir contenido de tipo texto.
- Compartir imágenes desde la aplicación.
- Compartir fotografías capturadas con la cámara.

### 3. Cámara del dispositivo

Integración del plugin `@nativescript/camera` para:

- Solicitar los permisos necesarios.
- Activar la cámara del dispositivo.
- Capturar fotografías.
- Mostrar la fotografía capturada dentro de la aplicación.
- Compartir la fotografía mediante Social Share.

### 4. Google Maps

Integración del plugin `@nativescript/google-maps` para:

- Mostrar Google Maps dentro de la aplicación.
- Configurar la API Key de Google Maps.
- Mostrar un marcador geográfico en el mapa.

### 5. Gestión de estado con NgRx

- Implementación de un reducer para administrar la lista de lectura.
- Acciones para agregar y eliminar videojuegos.
- Prevención de elementos duplicados.
- Selectores para consultar el estado de la lista.

### 6. Pruebas unitarias

Se implementó una suite de pruebas con Jasmine para verificar el funcionamiento del reducer de la lista de lectura.

Las pruebas comprueban:

1. Que el estado inicial sea una lista vacía.
2. Que se pueda agregar un videojuego.
3. Que no se agreguen videojuegos duplicados.
4. Que se pueda eliminar un videojuego.

## Configuración de pruebas con Karma

Se configuró Karma para ejecutar las pruebas unitarias y generar un reporte mediante `karma-junit-reporter`.

**Comando para ejecutar las pruebas:**

```bash
npm test
```

Este comando realiza dos operaciones:

1. Genera el archivo JavaScript de pruebas.
2. Ejecuta Karma y genera el reporte JUnit.

**Ubicación del reporte generado:**

```text
reports/junit.xml
```

**Resultado de la última ejecución:**

- Pruebas ejecutadas: 4
- Pruebas exitosas: 4
- Errores: 0
- Fallos: 0

## Estructura del proyecto

```text
GameExplorerFirebase/
│
├── App_Resources/
│   └── Android/
│       └── src/
│           ├── google-services.json
│           └── main/
│               └── AndroidManifest.xml
│
├── reports/
│   └── junit.xml
│
├── server/
│   ├── data/
│   │   └── gameexplorer.db
│   ├── database.ts
│   └── index.ts
│
├── src/
│   ├── app/
│   │   ├── home/
│   │   ├── maps/
│   │   ├── services/
│   │   ├── store/
│   │   ├── games/
│   │   ├── favorites/
│   │   ├── settings/
│   │   └── ...
│   ├── main.ts
│   └── polyfills.ts
│
├── karma.conf.js
├── package.json
├── tsconfig.json
└── tsconfig.spec.json
```

## Instalación y ejecución

1. Clonar el repositorio:

```bash
git clone https://github.com/albertocastro-hub/GameExplorerFirebase.git
```

2. Entrar en la carpeta del proyecto:

```bash
cd GameExplorerFirebase
```

3. Instalar las dependencias:

```bash
npm install
```

4. Configurar los archivos y credenciales propios de Firebase y Google Maps.

5. Ejecutar la aplicación mediante NativeScript en un dispositivo o emulador Android compatible.

## Configuración de servicios externos

Para utilizar todas las funcionalidades es necesario configurar:

- Un proyecto propio de Firebase.
- Firebase Cloud Messaging habilitado.
- El archivo `google-services.json` correspondiente a la aplicación.
- Una API Key propia de Google Maps con Maps SDK for Android habilitado y las restricciones correspondientes.

Las credenciales deben mantenerse protegidas y no publicarse sin las restricciones de seguridad adecuadas.

## Autor

Proyecto académico desarrollado como parte de la asignatura de desarrollo de aplicaciones móviles.

**Repositorio:**  
https://github.com/albertocastro-hub/GameExplorerFirebase

---

**GameExplorerFirebase** – Exploración de videojuegos e integración de servicios nativos y de Google.
