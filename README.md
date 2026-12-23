# En Sintonía

Plataforma web musical orientada al descubrimiento de artistas
y bandas, desarrollada como trabajo práctico final de la
Diplomatura en Fullstack de la UTN.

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