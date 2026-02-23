import axios from "axios";

async function descargarPosts() {

  const resultados = [];

  for (let i = 10; i <= 98; i += 10) {

    const grupo = [];

    for (let j = i; j < i + 10 && j <= 98; j++) {
      grupo.push(
        axios.get(`https://jsonplaceholder.typicode.com/posts/${j}`)
      );
    }

    const respuestas = await Promise.all(grupo);
    resultados.push(...respuestas);
  }

  console.log("✅ Posts descargados:", resultados.length);
}

descargarPosts();
