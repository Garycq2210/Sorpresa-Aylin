# Una sorpresa para Aylin – recopilador privado
El formulario está en index.html y se puede abrir como página HTML independiente para generar y descargar ZIP. No almacena datos desde la vista estática.

## Activar recepción automática en Google Drive
1. Crea una carpeta privada en Google Drive y copia su ID de la URL.
2. En https://script.google.com/ crea un proyecto nuevo.
3. Pega Code.gs en el archivo Code.gs. Crea un archivo HTML llamado Index y pega ahí todo index.html.
4. En Configuración del proyecto > Propiedades de la secuencia de comandos, agrega DRIVE_FOLDER_ID (ID de la carpeta) e INVITE_CODE (un código aleatorio largo, compartido solo con invitados).
5. Implementar > Nueva implementación > Aplicación web. Ejecutar como: Yo. Acceso: Cualquier persona, si la cuenta lo permite. Autoriza Drive. No compartas acceso a la carpeta.
6. Abre la URL /exec en un móvil y PC. Envía una carta de prueba con foto y comprueba que llega el ZIP. Prueba después un video cercano al límite. Comparte la URL y el código solo con invitados. Para cerrar, añade CLOSED=true a las propiedades.
7. GitHub puede almacenar los dos archivos como código fuente y GitHub Pages servir el HTML en modo descarga. Usa el enlace de la app de Apps Script para envío automático; el frontend de GitHub no tiene acceso directo a google.script.run. Para publicar el HTML estático, sube index.html a la raíz de tu repositorio.
8. Revisa cada entrega antes de descomprimir. Copia assets a Birthday-Gift-Aylin y el contenido de datos.js (previamente verificado con datos.json) al final de amigos/lista.js. El enlace musical es manual. Convierte MOV y otros formatos incompatibles si se necesita; el proyecto original silencia videos al inicio.
Límite elegido: 10 MiB por archivo, 20 MiB total y 50 archivos. La carga real depende de cuotas y límites de Apps Script; si falla, usa Descarga de copia y solicita envío manual. El código de invitación no es autenticación fuerte. Nunca publiques fotos o videos privados en un repositorio público sin permiso. JSZip se carga desde CDN y requiere conexión.
