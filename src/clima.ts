import axios from "axios";

type ClimaRespuesta = {
  data: any;
};

async function obtenerClima() {

  const fuentes: Promise<ClimaRespuesta>[] = [

    axios.get("https://wttr.in/Armenia?format=j1"),

    axios.get("https://api.open-meteo.com/v1/forecast?latitude=4.5339&longitude=-75.6811&current_weather=true"),

    axios.get("https://api.weatherapi.com/v1/current.json?key=demo&q=Armenia")

  ];

  try {

    const respuesta = await Promise.any(fuentes);

    let temp;

    if (respuesta.data.current_weather) {
      temp = respuesta.data.current_weather.temperature;
    }
    else if (respuesta.data.current) {
      temp = respuesta.data.current.temp_c;
    }
    else {
      temp = respuesta.data.current_condition[0].temp_C;
    }

    console.log(`🌡️ Clima en Armenia: ${temp}°C`);
  }
  catch {
    console.log("Error obteniendo clima");
  }
}

obtenerClima();
