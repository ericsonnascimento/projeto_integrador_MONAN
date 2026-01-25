// Código que inicializa o Express como servidor da aplicação

import { app } from './app';

const port = 3000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});