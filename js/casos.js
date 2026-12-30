// Expedientes ficticios. La posición de cada suceso se decide por la hora en UTC.
// Las dos muestras solo difieren en el minuto de una entrada del registro inicial.
const casos = {
  usb: {
    tarea: "Busca el mismo USB en la actividad del portátil y en las transferencias. El dato que necesitas es el nombre del archivo que llegó a esa memoria.",
    antes: "El portátil anota cuándo se abre la carpeta Clientes. Añade el registro de transferencias para comprobar si se escribió algún archivo en esa memoria.",
    despues: "Traza localiza el mismo USB-16 en ambos registros. La copia de clientes.xlsx aparece entre la conexión y la retirada del dispositivo.",
    id: "EV-024", fecha: "12/11/2026", nombre: "Memoria USB",
    pregunta: "¿Se copió la lista de clientes a un USB?",
    encargo: "El equipo de ventas avisa de que alguien conectó una memoria USB a su portátil. La empresa quiere saber si se llevó una copia de clientes.xlsx.",
    equipo: "Portátil PT-07", origen: "El equipo de soporte", archivo: "actividad.log",
    fuente: "Actividad del portátil", extra: "Transferencias USB", remitente: "El equipo de seguridad",
    deposito: "L-03", horas: ["09:12", "09:24", "10:05", "10:17"],
    correcta: "A", diferencia: ["08:43", "08:48"],
    eventos: [
      ["08:40", "USB conectado | USB-16", "Se conecta la memoria USB-16 al portátil."],
      ["08:43", "Carpeta abierta | Clientes", "Se abre la carpeta Clientes."],
      ["08:51", "USB retirado | USB-16", "Se retira la memoria USB-16."]
    ],
    segunda: ["08:45", "PT-07 | Clientes/clientes.xlsx | USB-16 | Copia completada", "El portátil copia clientes.xlsx a USB-16."],
    duda: "Abrir una carpeta permite consultar su contenido. Hace falta comprobar si el portátil escribió algún archivo en el USB.",
    resultado: "Copia confirmada", tipo: "si",
    conclusion: "A las 08:45 se copió clientes.xlsx a la memoria USB-16.",
    limite: "Los registros no identifican a la persona que hizo la copia.",
    proximo: "Contrastar la sesión del portátil con los accesos autorizados al equipo."
  },
  correo: {
    tarea: "Sigue el mensaje M-84 desde el buzón hasta el servidor de destino. Solo el segundo registro indica si aceptó el envío.",
    antes: "El buzón guarda el mensaje M-84 en Enviados. Añade el registro del servidor para saber qué pasó al intentar entregarlo.",
    despues: "Traza busca el identificador M-84 en los dos registros. El rechazo corresponde al mismo mensaje que lleva adjunto el contrato.",
    id: "EV-031", fecha: "18/11/2026", nombre: "Correo externo",
    pregunta: "¿Llegó el contrato a una dirección externa?",
    encargo: "El departamento jurídico detecta un correo con un contrato adjunto en la carpeta Enviados. Pide comprobar si el mensaje llegó al destinatario externo.",
    equipo: "Buzón LEG-02", origen: "El administrador de correo", archivo: "buzon.log",
    fuente: "Actividad del buzón", extra: "Entrega de correo", remitente: "El servicio de mensajería",
    deposito: "L-08", horas: ["12:20", "12:34", "12:48", "13:01"],
    correcta: "B", diferencia: ["11:22", "11:27"],
    eventos: [
      ["11:20", "M-84 | Adjunto | contrato.pdf", "Se adjunta contrato.pdf al mensaje M-84."],
      ["11:22", "M-84 | Enviar | Dirección externa", "Se solicita el envío a una dirección externa."],
      ["11:23", "M-84 | Archivado | Enviados", "El buzón guarda M-84 en Enviados."]
    ],
    segunda: ["11:24", "M-84 | Destino externo | Rechazo definitivo | Sin entrega", "El servidor rechaza la entrega del mensaje M-84."],
    duda: "El buzón guardó una copia del mensaje en Enviados. Falta saber si el servidor de destino lo aceptó.",
    resultado: "Entrega rechazada", tipo: "no",
    conclusion: "A las 11:24 el servidor rechazó el mensaje M-84. El contrato no llegó al destinatario por ese envío.",
    limite: "Este registro no descarta que el documento se haya compartido por otro medio.",
    proximo: "Revisar si hubo reenvíos posteriores del mismo archivo."
  },
  nube: {
    tarea: "Comprueba cuándo estuvo activo el enlace L-52 y qué tipo de acceso recogió el portal durante esos minutos.",
    antes: "Los permisos indican cuánto tiempo estuvo activo el enlace. Añade el registro de accesos para averiguar si alguien lo usó.",
    despues: "Traza busca accesos al enlace L-52 entre las 15:10 y las 15:21. La única entrada describe una vista previa. El portal no anotaba las descargas.",
    id: "EV-042", fecha: "23/11/2026", nombre: "Enlace compartido",
    pregunta: "¿Descargó alguien el presupuesto compartido?",
    encargo: "Una consultora compartió por error un enlace público a presupuesto.pdf. Quiere saber si alguien descargó el archivo antes de que retirara el enlace.",
    equipo: "Carpeta web PR-12", origen: "El equipo de gestión documental", archivo: "permisos.log",
    fuente: "Historial de permisos", extra: "Accesos al enlace", remitente: "La administración del portal",
    deposito: "L-14", horas: ["16:10", "16:16", "16:30", "16:42"],
    correcta: "A", diferencia: ["15:10", "15:13"],
    eventos: [
      ["15:05", "PR-12 | Archivo | presupuesto.pdf", "Se guarda presupuesto.pdf en la carpeta PR-12."],
      ["15:10", "L-52 | Enlace público creado", "Se crea el enlace público L-52."],
      ["15:21", "L-52 | Enlace revocado", "La consultora desactiva el enlace."]
    ],
    segunda: ["15:14", "L-52 | Vista previa | Descargas sin registrar", "El portal muestra una vista previa del documento."],
    duda: "El enlace estuvo activo durante once minutos. Los cambios de permisos no indican si alguien llegó a usarlo.",
    resultado: "Descarga sin confirmar", tipo: "duda",
    conclusion: "Alguien abrió una vista previa a las 15:14. El portal no registraba las descargas durante ese periodo.",
    limite: "Con estas dos fuentes no se puede confirmar ni descartar que se descargara una copia.",
    proximo: "Solicitar al proveedor los registros de transferencia del intervalo de 15:10 a 15:21."
  }
};

// Las referencias precalculadas solo se usan para estas muestras incluidas en la web.
const huellas = {
  "EV-024": {
    "A": "903987fee637f86209719a3ff5577899c5e3dceac00775afd161a124ad3bf409",
    "B": "ca4a104e6795ce99635afe892f9a97d269c233905fea286358e3d174d3b9ef1e"
  },
  "EV-031": {
    "A": "d5e4059edafed577aa2225e133d852d4e3425a38b721edf1dbd053aece5a1679",
    "B": "305a8827f62782af9fb536d046d1ba079c777d61e357c4f185802f56a83e64b7"
  },
  "EV-042": {
    "A": "5aaa8b42a1e964863d54b800a2b4cd2b8d12cffde8d049a23a767e5a43264b8b",
    "B": "e4bc2accb9ea54cd775996b37153c8993b38887829a08bf21d8b1b2f4189572c"
  }
};

function muestra(caso, copia) {
  const texto = caso.eventos.map(([hora, linea]) => hora + " | " + linea).join("\n");
  if (copia === caso.correcta) return texto;
  return texto.replace(...caso.diferencia);
}

function cronologia(caso, completa) {
  const lista = caso.eventos.slice();
  if (completa) lista.push(caso.segunda);
  return lista.sort((a, b) => a[0].localeCompare(b[0]));
}
