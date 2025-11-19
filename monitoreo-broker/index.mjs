import mqtt from "mqtt";
const mostrar_mensaje_okay = () => {
  console.log("Broker subscripto");
};

const mostrar_mensaje_error = () => {
  console.log("Broker no conectado");
};

const mostrar_mensaje_al_conectarse = () => {
  console.log("Broker conectado");
};
const client = mqtt.connect("mqtt://10.56.2.73:1883");

client.on("connect", () => {
  mostrar_mensaje_al_conectarse();
  client.subscribe("maquina/estado", (err) => {
    if (err) {
      mostrar_mensaje_error();
      prisma.alerts.create({data:{
        evento: "No es posible conectarse al servidor porque el topic esta mal."
      }})
      return;
    }
    setInterval(monitorear, 1000);
  });
});

const monitorear = () => {
  console.log("monitoreando");
  mostrar_mensaje_okay();
};
