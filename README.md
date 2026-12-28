# En Sintonía

En Sintonía es una aplicación web musical orientada al
descubrimiento de artistas y bandas, que permite explorar
información sobre sus trayectorias, géneros musicales y
países de origen.

El proyecto fue desarrollado como trabajo práctico final
de la Diplomatura en Fullstack de la Universidad
Tecnológica Nacional (UTN).

## Funcionalidades

- Exploración de artistas y bandas mediante TheAudioDB.
- Búsqueda y filtrado de artistas.
- Visualización de información detallada de cada artista.
- Inicio y cierre de sesión con una cuenta de demostración.
- Persistencia de sesión mediante localStorage.
- Formulario de contacto con envío real de correos electrónicos.
- Navegación entre páginas mediante React Router DOM.
- Página personalizada para rutas inexistentes (404).
- Diseño responsive.
- Mejoras de accesibilidad y navegación mediante teclado.

## Tecnologías utilizadas

- **React:** desarrollo de la interfaz de usuario.
- **JavaScript:** lógica y comportamiento de la aplicación.
- **Vite:** entorno de desarrollo y compilación.
- **React Router DOM:** navegación entre páginas.
- **CSS:** estilos y diseño responsive.
- **React Icons:** incorporación de iconos.
- **Fetch API:** consumo de servicios externos.
- **localStorage:** almacenamiento local de datos.
- **Git y GitHub:** control de versiones y desarrollo colaborativo.

## Servicios externos

### TheAudioDB

API pública utilizada para obtener información sobre
artistas y bandas musicales, incluyendo biografías,
géneros, países de origen e imágenes.

La aplicación realiza solicitudes HTTP mediante Fetch API
y procesa las respuestas en formato JSON.

Documentación oficial: https://www.theaudiodb.com/api_guide.php

### Web3Forms

Servicio utilizado para gestionar el envío de mensajes
del formulario de contacto por correo electrónico,
sin necesidad de implementar un backend propio.

Sitio oficial: https://web3forms.com/

## Instalación y ejecución

### Requisitos previos

- Node.js 24 o superior (se recomienda una versión LTS).
- npm.
- Git.
- Conexión a Internet para el consumo de servicios externos.

### Pasos de instalación

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/seba-alfano/TP-Final_UTN-Fullstack.git
   ```

2. Acceder a la carpeta del proyecto:

   ```bash
   cd TP-Final_UTN-Fullstack
   ```

3. Instalar las dependencias:

   ```bash
   npm ci
   ```

4. Configurar las variables de entorno siguiendo las
   instrucciones de la sección Configuración del
   formulario de contacto.

5. Iniciar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

6. Abrir en el navegador la dirección indicada por Vite,
   normalmente:

   http://localhost:5173/

## Configuración del formulario de contacto

El formulario utiliza Web3Forms para enviar mensajes por
correo electrónico sin necesidad de un backend propio.

### Pasos de configuración

1. Obtener una clave de acceso en https://web3forms.com/
2. Crear un archivo `.env.local` en la raíz del proyecto,
   utilizando `.env.example` como referencia.
3. Configurar la siguiente variable de entorno:

   ```env
   VITE_WEB3FORMS_ACCESS_KEY=tu_clave_de_acceso
   ```

4. Iniciar o reiniciar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

El archivo `.env.local` no se incluye en el repositorio.

## Comandos disponibles

| Comando | Descripción |
| --- | --- |
| `npm ci` | Instala las dependencias según el archivo de bloqueo. |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Genera la versión optimizada para producción. |
| `npm run preview` | Permite visualizar localmente la versión de producción generada. |
| `npm run lint` | Analiza el código mediante ESLint. |

## Estructura del proyecto

```text
TP-Final_UTN-Fullstack/
├── public/              # Recursos estáticos
├── src/
│   ├── components/     # Componentes reutilizables
│   ├── context/        # Contexto de autenticación
│   ├── router/         # Configuración de rutas
│   ├── styles/         # Estilos CSS
│   ├── views/          # Páginas de la aplicación
│   └── main.jsx        # Punto de entrada de React
├── .env.example        # Ejemplo de variables de entorno
├── .gitignore          # Archivos excluidos de Git
├── eslint.config.js    # Configuración de ESLint
├── index.html          # Documento HTML principal
├── package.json        # Dependencias y scripts
├── package-lock.json   # Versiones exactas de dependencias
├── vite.config.js      # Configuración de Vite
└── README.md           # Documentación del proyecto
```

## Cuenta de demostración

La aplicación incluye un sistema de autenticación
simulado con fines académicos.

Para iniciar sesión, ingresar a la sección Ingresar
y utilizar las siguientes credenciales:

| Campo | Valor |
| --- | --- |
| Correo electrónico | `admin@ensintonia.com` |
| Contraseña | `musica123` |

La autenticación se gestiona mediante React Context,
utilizando localStorage para mantener la sesión activa
al recargar la página.

Este sistema funciona exclusivamente en el frontend
y no utiliza un servidor de autenticación ni una
base de datos de usuarios.

Las credenciales son públicas y están destinadas
únicamente a la demostración del proyecto.

## Desarrolladores

Proyecto desarrollado de manera colaborativa por:

- **Diego Martín Balbuena Echevarría** — [GitHub](https://github.com/Diego-Balbuena)
- **Sebastián Alfano** — [GitHub](https://github.com/seba-alfano)

Trabajo práctico final de la Diplomatura en Fullstack
de la Universidad Tecnológica Nacional (UTN).