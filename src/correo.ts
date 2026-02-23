
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: "sr10996682@gmail.com",
    pass: "qrystynbzntglbnh"
  }
});

async function enviarCorreos() {

  for (let i = 0; i < 100; i++) {

    await transporter.sendMail({
      from: "sr10996682@gmail.com",
      to: `usuario${i}@mail.com`,
      subject: "Correo masivo",
      text: "Hola 👋"
    });

    console.log(`Correo ${i} enviado`);

    // pausa para que Gmail no bloquee
    await new Promise(res => setTimeout(res, 2000));
  }

  console.log("Correos enviados 🚀");
}

enviarCorreos();
