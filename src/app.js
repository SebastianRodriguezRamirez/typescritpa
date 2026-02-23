import dotenv from "dotenv";
dotenv.config();

import { generarDescripcion } from "./ia.js";

async function main() {

  const producto = "Reloj inteligente con monitoreo de salud";

  console.time("IA");

  const descripcion = await generarDescripcion(producto);

  console.timeEnd("IA");

  console.log("\n📢 Descripción generada:\n");
  console.log(descripcion);
}

main();
main();