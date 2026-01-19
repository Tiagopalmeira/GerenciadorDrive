// Configurações obtidas no Google Cloud Console
const CLIENT_ID = 'SEU_CLIENT_ID.apps.googleusercontent.com';
const API_KEY = 'SUA_API_KEY';
const DISCOVERY_DOCS = ["https://www.googleapis.com/discovery/v1/apis/drive/v3/rest"];
const SCOPES = 'https://www.googleapis.com/auth/drive.file';

let tokenClient;
let gapiInited = false;
let gsiInited = false;

// Inicializa a biblioteca GAPI
function gapiLoaded() {
  gapi.load('client', async () => {
    await gapi.client.init({
      apiKey: API_KEY,
      discoveryDocs: DISCOVERY_DOCS,
    });
    gapiInited = true;
  });
}

// Inicializa o Google Identity Services (Login)
function gsiLoaded() {
  tokenClient = google.accounts.oauth2.initTokenClient({
    client_id: CLIENT_ID,
    scope: SCOPES,
    callback: '', // definido na hora do uso
  });
  gsiInited = true;
}

// Função de Upload Simples
async function uploadFile(fileContent, fileName) {
  const file = new Blob([fileContent], {type: 'text/plain'});
  const metadata = {
    'name': fileName,
    'mimeType': 'text/plain'
  };

  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], {type: 'application/json'}));
  form.append('file', file);

  fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
    method: 'POST',
    headers: new Headers({'Authorization': 'Bearer ' + gapi.client.getToken().access_token}),
    body: form
  }).then(res => res.json()).then(console.log);
}