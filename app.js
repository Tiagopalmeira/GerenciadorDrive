async function listFiles() {
  const response = await gapi.client.drive.files.list({
    pageSize: 10,
    fields: 'files(id, name, permissions)',
  });
  const files = response.result.files;
  renderFiles(files);
}

async function shareFile(fileId, email) {
  await gapi.client.drive.permissions.create({
    fileId: fileId,
    resource: {
      'role': 'reader', // ou 'writer' para editor
      'type': 'user',
      'emailAddress': email
    }
  });
  alert('Acesso concedido!');
}

async function revokeAccess(fileId, permissionId) {
  await gapi.client.drive.permissions.delete({
    fileId: fileId,
    permissionId: permissionId
  });
}