# JustMeetingPoint Web

Sitio web oficial de publicación del proyecto **JustMeetingPoint (JMP)**.

## Enlaces

```text
Sitio publicado:
https://SergiByte92.github.io/justmeetingpoint-web/

Repositorio web:
https://github.com/SergiByte92/justmeetingpoint-web

Cliente Android / MAUI:
https://github.com/SergiByte92/JustMeetingPoint.Maui

Servidor backend:
https://github.com/SergiByte92/just-meeting-point

Portfolio personal:
https://sergibyte92.github.io/
```

## Contenido incluido

```text
justmeetingpoint-web/
├── index.html
├── styles.css
├── script.js
├── README.md
├── assets/
│   ├── app-icon.png
│   ├── screenshot-login.png
│   ├── screenshot-home.png
│   ├── screenshot-groups.png
│   ├── screenshot-create-group.png
│   ├── screenshot-lobby.png
│   ├── screenshot-result.png
│   ├── screenshot-result-screen.png
│   ├── demo-poster.png
│   ├── jmp-demo-background.png
│   └── JustMeetingPoint-demo-v1.0.0.mp4
└── downloads/
    ├── JustMeetingPoint-android-v1.0.0.apk
    └── JustMeetingPoint-manual-v1.0.0.pdf
```

## Publicación actual

La web está centrada exclusivamente en la versión **Android** del proyecto. No hay versión Windows/escritorio publicada.

La APK corresponde a una **versión académica de demostración**. Para ejecutar el flujo completo necesita conectarse a un servidor backend JustMeetingPoint activo y accesible desde el dispositivo Android o emulador.

La demo en vídeo documenta el funcionamiento completo en un entorno preparado. La versión incluida está editada para mostrar únicamente la demo de la aplicación, sin la parte final de OBS.

## Descargas

| Recurso | Archivo |
|---|---|
| Android APK | `JustMeetingPoint-android-v1.0.0.apk` |
| Vídeo demo | `JustMeetingPoint-demo-v1.0.0.mp4` |
| Manual PDF | `JustMeetingPoint-manual-v1.0.0.pdf` |
| Fondo para grabación demo | `jmp-demo-background.png` |

## Versionado

Se usa Semantic Versioning:

```text
MAJOR.MINOR.PATCH
```

Versión actual:

```text
v1.0.0
```

## Actualizar el repositorio desde esta carpeta

Desde la carpeta raíz del sitio:

```bash
git init
git branch -M main
git remote add origin https://github.com/SergiByte92/justmeetingpoint-web.git
git fetch origin main
git add .
git commit -m "Update JustMeetingPoint landing page"
git push -u origin main --force-with-lease
```

Si el remoto ya existe:

```bash
git remote set-url origin https://github.com/SergiByte92/justmeetingpoint-web.git
git add .
git commit -m "Update JustMeetingPoint landing page"
git push -u origin main --force-with-lease
```

Si ya estás trabajando sobre un clon normal del repositorio:

```bash
git add .
git commit -m "Update JustMeetingPoint landing page"
git push
```

## Activar GitHub Pages

1. Entrar en el repositorio `justmeetingpoint-web`.
2. Ir a **Settings -> Pages**.
3. En **Build and deployment**, seleccionar **Deploy from a branch**.
4. Elegir rama `main`.
5. Elegir carpeta `/ (root)`.
6. Guardar.
7. La web quedará publicada en:

```text
https://SergiByte92.github.io/justmeetingpoint-web/
```

## Texto para el documento SitioEquipoNN

```text
Nombre del proyecto: JustMeetingPoint (JMP)

URL del sitio web:
https://SergiByte92.github.io/justmeetingpoint-web/

Repositorio del sitio web:
https://github.com/SergiByte92/justmeetingpoint-web

Repositorio cliente Android / MAUI:
https://github.com/SergiByte92/JustMeetingPoint.Maui

Repositorio backend:
https://github.com/SergiByte92/just-meeting-point

Descripción:
El sitio web presenta JustMeetingPoint, una aplicación Android cliente-servidor para organizar quedadas grupales mediante el cálculo de un punto de encuentro equilibrado. La web incluye descripción del proyecto, capturas reales de la aplicación, vídeo de demostración, enlace de descarga del APK, manual de instalación y uso, información técnica del stack, privacidad, agradecimientos y enlaces a los repositorios.

Contenido publicado:
- Descripción detallada de la aplicación.
- Capturas reales actualizadas del flujo principal.
- Vídeo demo editado, sin la parte final de OBS.
- Descarga del APK Android.
- Manual de instalación y uso para usuarios sin conocimientos técnicos.
- Nota de entorno de ejecución cliente-servidor.
- Información técnica de arquitectura.
- Enlaces a repositorios y portfolio personal.

Nomenclatura de paquetes:
- Android: JustMeetingPoint-android-v1.0.0.apk
- Vídeo demo: JustMeetingPoint-demo-v1.0.0.mp4
- Manual: JustMeetingPoint-manual-v1.0.0.pdf

Nota técnica:
La APK publicada corresponde a una versión académica de demostración. Para ejecutar el flujo completo, la aplicación necesita conectarse a un servidor backend JustMeetingPoint activo y accesible desde el dispositivo Android o emulador. La demo en vídeo documenta el funcionamiento completo en un entorno preparado. La versión incluida está editada para mostrar únicamente la demo de la aplicación, sin la parte final de OBS.

Versión:
v1.0.0, siguiendo Semantic Versioning: MAJOR.MINOR.PATCH.
```
