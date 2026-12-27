// Configura DRIVE_FOLDER_ID e INVITE_CODE en las propiedades del proyecto.
// No compartas el código ni hagas pública la carpeta.
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Una sorpresa para Aylin')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
function guardarZip(nombre, encoded, pin) {
  const props = PropertiesService.getScriptProperties();
  const folder = props.getProperty('DRIVE_FOLDER_ID');
  const code = props.getProperty('INVITE_CODE');
  if (!folder || !code || props.getProperty('CLOSED') === 'true')
    throw new Error('El formulario no está disponible.');
  if (typeof pin !== 'string' || pin !== code)
    throw new Error('El código de invitación no es correcto.');
  const maxBytes = 21 * 1024 * 1024;
  if (typeof encoded !== 'string' || encoded.length > Math.ceil(maxBytes/3)*4)
    throw new Error('El ZIP supera el tamaño permitido.');
  const bytes = Utilities.base64Decode(encoded);
  if (bytes.length < 22 || bytes.length > maxBytes || bytes[0] !== 80 || bytes[1] !== 75 || bytes[2] !== 3 || bytes[3] !== 4)
    throw new Error('El archivo no es un ZIP válido.');
  const safe = String(nombre).replace(/[^A-Za-z0-9_-]/g,'').slice(0,80) || 'Amigo';
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) throw new Error('Hay otro envío en curso; inténtalo nuevamente.');
  try {
    const day = Utilities.formatDate(new Date(), 'UTC', 'yyyyMMdd');
    const key = 'COUNT_'+day;
    const count = Number(props.getProperty(key)||0);
    if(count >= 100) throw new Error('Se alcanzó el límite diario.');
    const filename = safe+'_'+Utilities.getUuid().slice(0,8)+'.zip';
    DriveApp.getFolderById(folder).createFile(Utilities.newBlob(bytes,'application/zip',filename));
    props.setProperty(key,String(count+1));
    return {ok:true};
  } finally { lock.releaseLock(); }
}
