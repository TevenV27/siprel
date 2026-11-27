import 'reflect-metadata';
import { crearAplicacion } from './app';

async function iniciar() {
  const app = await crearAplicacion();
  await app.listen(Number(process.env.PORT ?? 3000), '127.0.0.1');
}

void iniciar();
