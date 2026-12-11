'use strict';
/* Archivo generado por scripts/actualizar-disponibilidad.js desde los calendarios
   publicados de las salas. Lo reescribe la tarea programada de GitHub; no editarlo a mano.
   verificado: último día (Bogotá) en que se pudo leer al menos un calendario.
   actualizado: última vez que cambió algo de este archivo.
   avisado: día en que la tarea quedó en rojo por no poder leer ningún calendario.
   dias: días hábiles desde el lunes de esta semana hasta el fin del último mes que muestra
   la página (MESES en el script);
   festivos: los de ese rango.
   errores: salas cuyo calendario no se pudo leer en la última ejecución; si conservan
   datos en "ocupado", son los de la última lectura buena del mismo día. */
window.DISPONIBILIDAD = {
 "verificado": "2026-12-11",
 "actualizado": "2026-12-11T16:16:17-05:00",
 "avisado": null,
 "dias": [
  "2026-12-07",
  "2026-12-09",
  "2026-12-10",
  "2026-12-11",
  "2026-12-14",
  "2026-12-15",
  "2026-12-16",
  "2026-12-17",
  "2026-12-18",
  "2026-12-21",
  "2026-12-22",
  "2026-12-23",
  "2026-12-24",
  "2026-12-28",
  "2026-12-29",
  "2026-12-30",
  "2026-12-31",
  "2027-01-04",
  "2027-01-05",
  "2027-01-06",
  "2027-01-07",
  "2027-01-08",
  "2027-01-12",
  "2027-01-13",
  "2027-01-14",
  "2027-01-15",
  "2027-01-18",
  "2027-01-19",
  "2027-01-20",
  "2027-01-21",
  "2027-01-22",
  "2027-01-25",
  "2027-01-26",
  "2027-01-27",
  "2027-01-28",
  "2027-01-29",
  "2027-02-01",
  "2027-02-02",
  "2027-02-03",
  "2027-02-04",
  "2027-02-05",
  "2027-02-08",
  "2027-02-09",
  "2027-02-10",
  "2027-02-11",
  "2027-02-12",
  "2027-02-15",
  "2027-02-16",
  "2027-02-17",
  "2027-02-18",
  "2027-02-19",
  "2027-02-22",
  "2027-02-23",
  "2027-02-24",
  "2027-02-25",
  "2027-02-26",
  "2027-03-01",
  "2027-03-02",
  "2027-03-03",
  "2027-03-04",
  "2027-03-05",
  "2027-03-08",
  "2027-03-09",
  "2027-03-10",
  "2027-03-11",
  "2027-03-12",
  "2027-03-15",
  "2027-03-16",
  "2027-03-17",
  "2027-03-18",
  "2027-03-19",
  "2027-03-23",
  "2027-03-24",
  "2027-03-29",
  "2027-03-30",
  "2027-03-31",
  "2027-04-01",
  "2027-04-02",
  "2027-04-05",
  "2027-04-06",
  "2027-04-07",
  "2027-04-08",
  "2027-04-09",
  "2027-04-12",
  "2027-04-13",
  "2027-04-14",
  "2027-04-15",
  "2027-04-16",
  "2027-04-19",
  "2027-04-20",
  "2027-04-21",
  "2027-04-22",
  "2027-04-23",
  "2027-04-26",
  "2027-04-27",
  "2027-04-28",
  "2027-04-29",
  "2027-04-30",
  "2027-05-03",
  "2027-05-04",
  "2027-05-05",
  "2027-05-06",
  "2027-05-07",
  "2027-05-11",
  "2027-05-12",
  "2027-05-13",
  "2027-05-14",
  "2027-05-17",
  "2027-05-18",
  "2027-05-19",
  "2027-05-20",
  "2027-05-21",
  "2027-05-24",
  "2027-05-25",
  "2027-05-26",
  "2027-05-27",
  "2027-05-28",
  "2027-06-01",
  "2027-06-02",
  "2027-06-03",
  "2027-06-04",
  "2027-06-08",
  "2027-06-09",
  "2027-06-10",
  "2027-06-11",
  "2027-06-14",
  "2027-06-15",
  "2027-06-16",
  "2027-06-17",
  "2027-06-18",
  "2027-06-21",
  "2027-06-22",
  "2027-06-23",
  "2027-06-24",
  "2027-06-25",
  "2027-06-28",
  "2027-06-29",
  "2027-06-30",
  "2027-07-01",
  "2027-07-02",
  "2027-07-06",
  "2027-07-07",
  "2027-07-08",
  "2027-07-09",
  "2027-07-12",
  "2027-07-13",
  "2027-07-14",
  "2027-07-15",
  "2027-07-16",
  "2027-07-19",
  "2027-07-21",
  "2027-07-22",
  "2027-07-23",
  "2027-07-26",
  "2027-07-27",
  "2027-07-28",
  "2027-07-29",
  "2027-07-30",
  "2027-08-02",
  "2027-08-03",
  "2027-08-04",
  "2027-08-05",
  "2027-08-06",
  "2027-08-09",
  "2027-08-10",
  "2027-08-11",
  "2027-08-12",
  "2027-08-13",
  "2027-08-17",
  "2027-08-18",
  "2027-08-19",
  "2027-08-20",
  "2027-08-23",
  "2027-08-24",
  "2027-08-25",
  "2027-08-26",
  "2027-08-27",
  "2027-08-30",
  "2027-08-31",
  "2027-09-01",
  "2027-09-02",
  "2027-09-03",
  "2027-09-06",
  "2027-09-07",
  "2027-09-08",
  "2027-09-09",
  "2027-09-10",
  "2027-09-13",
  "2027-09-14",
  "2027-09-15",
  "2027-09-16",
  "2027-09-17",
  "2027-09-20",
  "2027-09-21",
  "2027-09-22",
  "2027-09-23",
  "2027-09-24",
  "2027-09-27",
  "2027-09-28",
  "2027-09-29",
  "2027-09-30",
  "2027-10-01",
  "2027-10-04",
  "2027-10-05",
  "2027-10-06",
  "2027-10-07",
  "2027-10-08",
  "2027-10-11",
  "2027-10-12",
  "2027-10-13",
  "2027-10-14",
  "2027-10-15",
  "2027-10-19",
  "2027-10-20",
  "2027-10-21",
  "2027-10-22",
  "2027-10-25",
  "2027-10-26",
  "2027-10-27",
  "2027-10-28",
  "2027-10-29",
  "2027-11-02",
  "2027-11-03",
  "2027-11-04",
  "2027-11-05",
  "2027-11-08",
  "2027-11-09",
  "2027-11-10",
  "2027-11-11",
  "2027-11-12",
  "2027-11-16",
  "2027-11-17",
  "2027-11-18",
  "2027-11-19",
  "2027-11-22",
  "2027-11-23",
  "2027-11-24",
  "2027-11-25",
  "2027-11-26",
  "2027-11-29",
  "2027-11-30"
 ],
 "festivos": [
  "2026-12-08",
  "2026-12-25",
  "2027-01-01",
  "2027-01-11",
  "2027-03-22",
  "2027-03-25",
  "2027-03-26",
  "2027-05-10",
  "2027-05-31",
  "2027-06-07",
  "2027-07-05",
  "2027-07-20",
  "2027-08-16",
  "2027-10-18",
  "2027-11-01",
  "2027-11-15"
 ],
 "ocupado": {
  "Sala 1": {
   "2026-12-07": [],
   "2026-12-09": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento · Juan Camilo Patiño Amortegui",
      "l": "Sala 1"
     }
    ],
    [
     "10:00",
     "12:00",
     {
      "t": "Capacitación unidad de Ejecución de Proyectos - Proceso de PQRSD · Ana Cristina Alzate Serna",
      "l": "Salas 1 y 2"
     }
    ],
    [
     "14:00",
     "18:00",
     {
      "t": "Reserva · Luisa Fernanda Bedoya Rojas",
      "l": "Salas 1 y 2",
      "k": "i"
     }
    ]
   ],
   "2026-12-10": [
    [
     "08:00",
     "17:00",
     {
      "t": "Reserva · Deiby Valencia Salgado",
      "l": "Sala 1",
      "k": "i"
     }
    ]
   ],
   "2026-12-11": [
    [
     "08:00",
     "17:00",
     {
      "t": "Reserva · Deiby Valencia Salgado",
      "l": "Sala 1",
      "k": "i"
     }
    ]
   ],
   "2026-12-14": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial  · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ],
    [
     "10:00",
     "12:00",
     {
      "t": "capacitación sistema de seguimiento PQR    · Ana Cristina Alzate",
      "l": "Salas 1 y 2"
     }
    ],
    [
     "14:00",
     "17:00",
     {
      "t": "mesa de personas  · MARIA ELENA MORALES HERNANDEZ",
      "l": "Sala 1"
     }
    ]
   ],
   "2026-12-15": [
    [
     "08:00",
     "12:00",
     {
      "t": "Mesa de gobernanza y gestión de recurso hídrico  · Maribel Duque",
      "l": "Salas 1 y 2",
      "k": "e"
     }
    ],
    [
     "14:00",
     "16:00",
     {
      "t": "Avance de tablero  · Patricia Elena Giraldo",
      "l": "Sala 1"
     }
    ]
   ],
   "2026-12-16": [
    [
     "09:00",
     "12:00",
     {
      "t": "COMITÉS DE LIQUIDACIÓN CONTRACTUAL · OLGA LUCIA SUAREZ MORENO",
      "l": "Sala 1"
     }
    ],
    [
     "14:00",
     "16:00",
     {
      "t": "COMITÉ CONTINGENCIAS 3  · David Alberto Hernández Parra",
      "l": "Sala 1"
     }
    ]
   ],
   "2026-12-17": [
    [
     "08:00",
     "10:00",
     {
      "t": "REUNIÓN DE SEGUIMIENTO CONTRATO No 4600108587 de 2026 · LILIANA PATRICIA GARCIA GOMEZ",
      "l": "Sala 1"
     }
    ],
    [
     "13:30",
     "16:00",
     {
      "t": "Comite contrato 4600108856 de 2026 · DORIS VALENCIA JARAMILLO",
      "l": "Sala 1"
     }
    ]
   ],
   "2026-12-18": [],
   "2026-12-21": [
    [
     "09:00",
     "10:30",
     {
      "t": "Espacio de atención y consulta  · María José Mosquera Martínez",
      "l": "Sala 1"
     }
    ]
   ],
   "2026-12-22": [
    [
     "08:00",
     "10:00",
     {
      "t": "SESGUIENTO AL CONTRATO No 4600108640 y 4600108640 de 2026 · LILIANA PATRICIA GARCIA GOMEZ",
      "l": "Sala 1"
     }
    ],
    [
     "10:00",
     "12:00",
     {
      "t": "comite de seguimiento 4600108590 y 4600108611 · LAURA LOPEZ",
      "l": "Sala 1"
     }
    ],
    [
     "14:00",
     "18:00",
     {
      "t": "Reserva · Luisa Fernanda Bedoya Rojas",
      "l": "Salas 1 y 2",
      "k": "i"
     }
    ]
   ],
   "2026-12-23": [
    [
     "10:00",
     "12:00",
     {
      "t": "Comité de seguimiento 4600103253 · LAURA LOPEZ",
      "l": "Sala 1"
     }
    ]
   ],
   "2026-12-24": [],
   "2026-12-28": [
    [
     "09:00",
     "10:30",
     {
      "t": "Espacio de atención y consulta  · María José Mosquera Martínez",
      "l": "Sala 1"
     }
    ]
   ],
   "2026-12-29": [
    [
     "14:00",
     "18:00",
     {
      "t": "Reserva · Luisa Fernanda Bedoya Rojas",
      "l": "Salas 1 y 2",
      "k": "i"
     }
    ]
   ],
   "2026-12-30": [],
   "2026-12-31": [],
   "2027-01-04": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento  territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-01-05": [],
   "2027-01-06": [],
   "2027-01-07": [],
   "2027-01-08": [],
   "2027-01-12": [],
   "2027-01-13": [],
   "2027-01-14": [],
   "2027-01-15": [],
   "2027-01-18": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento  territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-01-19": [],
   "2027-01-20": [],
   "2027-01-21": [],
   "2027-01-22": [],
   "2027-01-25": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-01-26": [],
   "2027-01-27": [],
   "2027-01-28": [],
   "2027-01-29": [],
   "2027-02-01": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel  Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-02-02": [],
   "2027-02-03": [],
   "2027-02-04": [],
   "2027-02-05": [],
   "2027-02-08": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial  · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-02-09": [],
   "2027-02-10": [],
   "2027-02-11": [],
   "2027-02-12": [],
   "2027-02-15": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-02-16": [],
   "2027-02-17": [],
   "2027-02-18": [],
   "2027-02-19": [],
   "2027-02-22": [
    [
     "08:00",
     "10:00",
     {
      "t": "comité de territorio  · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-02-23": [],
   "2027-02-24": [],
   "2027-02-25": [],
   "2027-02-26": [],
   "2027-03-01": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-03-02": [],
   "2027-03-03": [],
   "2027-03-04": [],
   "2027-03-05": [],
   "2027-03-08": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-03-09": [],
   "2027-03-10": [],
   "2027-03-11": [],
   "2027-03-12": [],
   "2027-03-15": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-03-16": [],
   "2027-03-17": [],
   "2027-03-18": [],
   "2027-03-19": [],
   "2027-03-23": [],
   "2027-03-24": [],
   "2027-03-29": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-03-30": [],
   "2027-03-31": [],
   "2027-04-01": [],
   "2027-04-02": [],
   "2027-04-05": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-04-06": [],
   "2027-04-07": [],
   "2027-04-08": [],
   "2027-04-09": [],
   "2027-04-12": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-04-13": [],
   "2027-04-14": [],
   "2027-04-15": [],
   "2027-04-16": [],
   "2027-04-19": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-04-20": [],
   "2027-04-21": [],
   "2027-04-22": [],
   "2027-04-23": [],
   "2027-04-26": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-04-27": [],
   "2027-04-28": [],
   "2027-04-29": [],
   "2027-04-30": [],
   "2027-05-03": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-05-04": [],
   "2027-05-05": [],
   "2027-05-06": [],
   "2027-05-07": [],
   "2027-05-11": [],
   "2027-05-12": [],
   "2027-05-13": [],
   "2027-05-14": [],
   "2027-05-17": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-05-18": [],
   "2027-05-19": [],
   "2027-05-20": [],
   "2027-05-21": [],
   "2027-05-24": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-05-25": [],
   "2027-05-26": [],
   "2027-05-27": [],
   "2027-05-28": [],
   "2027-06-01": [],
   "2027-06-02": [],
   "2027-06-03": [],
   "2027-06-04": [],
   "2027-06-08": [],
   "2027-06-09": [],
   "2027-06-10": [],
   "2027-06-11": [],
   "2027-06-14": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-06-15": [],
   "2027-06-16": [],
   "2027-06-17": [],
   "2027-06-18": [],
   "2027-06-21": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-06-22": [],
   "2027-06-23": [],
   "2027-06-24": [],
   "2027-06-25": [],
   "2027-06-28": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-06-29": [],
   "2027-06-30": [],
   "2027-07-01": [],
   "2027-07-02": [],
   "2027-07-06": [],
   "2027-07-07": [],
   "2027-07-08": [],
   "2027-07-09": [],
   "2027-07-12": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-07-13": [],
   "2027-07-14": [],
   "2027-07-15": [],
   "2027-07-16": [],
   "2027-07-19": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-07-21": [],
   "2027-07-22": [],
   "2027-07-23": [],
   "2027-07-26": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-07-27": [],
   "2027-07-28": [],
   "2027-07-29": [],
   "2027-07-30": [],
   "2027-08-02": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-08-03": [],
   "2027-08-04": [],
   "2027-08-05": [],
   "2027-08-06": [],
   "2027-08-09": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-08-10": [],
   "2027-08-11": [],
   "2027-08-12": [],
   "2027-08-13": [],
   "2027-08-17": [],
   "2027-08-18": [],
   "2027-08-19": [],
   "2027-08-20": [],
   "2027-08-23": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-08-24": [],
   "2027-08-25": [],
   "2027-08-26": [],
   "2027-08-27": [],
   "2027-08-30": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-08-31": [],
   "2027-09-01": [],
   "2027-09-02": [],
   "2027-09-03": [],
   "2027-09-06": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-09-07": [],
   "2027-09-08": [],
   "2027-09-09": [],
   "2027-09-10": [],
   "2027-09-13": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-09-14": [],
   "2027-09-15": [],
   "2027-09-16": [],
   "2027-09-17": [],
   "2027-09-20": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-09-21": [],
   "2027-09-22": [],
   "2027-09-23": [],
   "2027-09-24": [],
   "2027-09-27": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-09-28": [],
   "2027-09-29": [],
   "2027-09-30": [],
   "2027-10-01": [],
   "2027-10-04": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-10-05": [],
   "2027-10-06": [],
   "2027-10-07": [],
   "2027-10-08": [],
   "2027-10-11": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-10-12": [],
   "2027-10-13": [],
   "2027-10-14": [],
   "2027-10-15": [],
   "2027-10-19": [],
   "2027-10-20": [],
   "2027-10-21": [],
   "2027-10-22": [],
   "2027-10-25": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-10-26": [],
   "2027-10-27": [],
   "2027-10-28": [],
   "2027-10-29": [],
   "2027-11-02": [],
   "2027-11-03": [],
   "2027-11-04": [],
   "2027-11-05": [],
   "2027-11-08": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-11-09": [],
   "2027-11-10": [],
   "2027-11-11": [],
   "2027-11-12": [],
   "2027-11-16": [],
   "2027-11-17": [],
   "2027-11-18": [],
   "2027-11-19": [],
   "2027-11-22": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-11-23": [],
   "2027-11-24": [],
   "2027-11-25": [],
   "2027-11-26": [],
   "2027-11-29": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-11-30": []
  },
  "Sala 2": {
   "2026-12-07": [],
   "2026-12-09": [
    [
     "10:00",
     "12:00",
     {
      "t": "Capacitación unidad de Ejecución de Proyectos - Proceso de PQRSD · Ana Cristina Alzate Serna",
      "l": "Salas 1 y 2"
     }
    ],
    [
     "14:00",
     "18:00",
     {
      "t": "Reserva · Luisa Fernanda Bedoya Rojas",
      "l": "Salas 1 y 2",
      "k": "i"
     }
    ]
   ],
   "2026-12-10": [
    [
     "07:30",
     "17:30",
     {
      "t": "Feria de emprendimiento  · Paula Andrea Bedoya",
      "l": "Sala 2"
     }
    ]
   ],
   "2026-12-11": [
    [
     "08:00",
     "12:00",
     {
      "t": "REVISION DISEÑO VIAL CONTRATO No 4600108587 de 2026 · LILIANA PATRICIA GARCIA GOMEZ",
      "l": "Sala 2"
     }
    ]
   ],
   "2026-12-14": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial  · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ],
    [
     "10:00",
     "12:00",
     {
      "t": "capacitación sistema de seguimiento PQR    · Ana Cristina Alzate",
      "l": "Salas 1 y 2"
     }
    ],
    [
     "14:00",
     "16:00",
     {
      "t": "comitE DE OBRA · LILIANA PATRICIA GARCIA GOMEZ",
      "l": "Sala 2"
     }
    ]
   ],
   "2026-12-15": [
    [
     "08:00",
     "12:00",
     {
      "t": "Mesa de gobernanza y gestión de recurso hídrico  · Maribel Duque",
      "l": "Salas 1 y 2",
      "k": "e"
     }
    ],
    [
     "14:00",
     "16:30",
     {
      "t": "Medida de Rehabilitación en Salud Gobernación de Antioquia · Andree Uribe",
      "l": "Sala 2"
     }
    ]
   ],
   "2026-12-16": [
    [
     "08:00",
     "12:00",
     {
      "t": "Comite tecnico proyectos PDTs · Monica Montoya",
      "l": "Sala 2"
     }
    ],
    [
     "14:00",
     "17:00",
     {
      "t": "COMITE DE OBRA · LILIANA PATRICIA GARCIA GOMEZ",
      "l": "Sala 2"
     }
    ]
   ],
   "2026-12-17": [],
   "2026-12-18": [
    [
     "08:00",
     "12:00",
     {
      "t": "Motivo:** Comité de seguimiento a contrato  · Assiel Perez Romo",
      "l": "Sala 2"
     }
    ]
   ],
   "2026-12-21": [],
   "2026-12-22": [
    [
     "07:30",
     "09:00",
     {
      "t": "Comité de obra · LILIANA PATRICIA GARCIA GOMEZ",
      "l": "Sala 2"
     }
    ],
    [
     "09:00",
     "12:00",
     {
      "t": "Revision necesidades barreras CAPRE - ICBF · Andree Uribe",
      "l": "Sala 2"
     }
    ],
    [
     "14:00",
     "18:00",
     {
      "t": "Reserva · Luisa Fernanda Bedoya Rojas",
      "l": "Salas 1 y 2",
      "k": "i"
     }
    ]
   ],
   "2026-12-23": [],
   "2026-12-24": [],
   "2026-12-28": [],
   "2026-12-29": [
    [
     "14:00",
     "18:00",
     {
      "t": "Reserva · Luisa Fernanda Bedoya Rojas",
      "l": "Salas 1 y 2",
      "k": "i"
     }
    ]
   ],
   "2026-12-30": [],
   "2026-12-31": [],
   "2027-01-04": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento  territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-01-05": [],
   "2027-01-06": [],
   "2027-01-07": [],
   "2027-01-08": [],
   "2027-01-12": [],
   "2027-01-13": [],
   "2027-01-14": [],
   "2027-01-15": [],
   "2027-01-18": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento  territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-01-19": [],
   "2027-01-20": [],
   "2027-01-21": [],
   "2027-01-22": [],
   "2027-01-25": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-01-26": [],
   "2027-01-27": [],
   "2027-01-28": [],
   "2027-01-29": [],
   "2027-02-01": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel  Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-02-02": [],
   "2027-02-03": [],
   "2027-02-04": [],
   "2027-02-05": [],
   "2027-02-08": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial  · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-02-09": [],
   "2027-02-10": [],
   "2027-02-11": [],
   "2027-02-12": [],
   "2027-02-15": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-02-16": [],
   "2027-02-17": [],
   "2027-02-18": [],
   "2027-02-19": [],
   "2027-02-22": [
    [
     "08:00",
     "10:00",
     {
      "t": "comité de territorio  · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-02-23": [],
   "2027-02-24": [],
   "2027-02-25": [],
   "2027-02-26": [],
   "2027-03-01": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-03-02": [],
   "2027-03-03": [],
   "2027-03-04": [],
   "2027-03-05": [],
   "2027-03-08": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-03-09": [],
   "2027-03-10": [],
   "2027-03-11": [],
   "2027-03-12": [],
   "2027-03-15": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-03-16": [],
   "2027-03-17": [],
   "2027-03-18": [],
   "2027-03-19": [],
   "2027-03-23": [],
   "2027-03-24": [],
   "2027-03-29": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-03-30": [],
   "2027-03-31": [],
   "2027-04-01": [],
   "2027-04-02": [],
   "2027-04-05": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-04-06": [],
   "2027-04-07": [],
   "2027-04-08": [],
   "2027-04-09": [],
   "2027-04-12": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-04-13": [],
   "2027-04-14": [],
   "2027-04-15": [],
   "2027-04-16": [],
   "2027-04-19": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-04-20": [],
   "2027-04-21": [],
   "2027-04-22": [],
   "2027-04-23": [],
   "2027-04-26": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-04-27": [],
   "2027-04-28": [],
   "2027-04-29": [],
   "2027-04-30": [],
   "2027-05-03": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-05-04": [],
   "2027-05-05": [],
   "2027-05-06": [],
   "2027-05-07": [],
   "2027-05-11": [],
   "2027-05-12": [],
   "2027-05-13": [],
   "2027-05-14": [],
   "2027-05-17": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-05-18": [],
   "2027-05-19": [],
   "2027-05-20": [],
   "2027-05-21": [],
   "2027-05-24": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-05-25": [],
   "2027-05-26": [],
   "2027-05-27": [],
   "2027-05-28": [],
   "2027-06-01": [],
   "2027-06-02": [],
   "2027-06-03": [],
   "2027-06-04": [],
   "2027-06-08": [],
   "2027-06-09": [],
   "2027-06-10": [],
   "2027-06-11": [],
   "2027-06-14": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-06-15": [],
   "2027-06-16": [],
   "2027-06-17": [],
   "2027-06-18": [],
   "2027-06-21": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-06-22": [],
   "2027-06-23": [],
   "2027-06-24": [],
   "2027-06-25": [],
   "2027-06-28": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-06-29": [],
   "2027-06-30": [],
   "2027-07-01": [],
   "2027-07-02": [],
   "2027-07-06": [],
   "2027-07-07": [],
   "2027-07-08": [],
   "2027-07-09": [],
   "2027-07-12": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-07-13": [],
   "2027-07-14": [],
   "2027-07-15": [],
   "2027-07-16": [],
   "2027-07-19": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-07-21": [],
   "2027-07-22": [],
   "2027-07-23": [],
   "2027-07-26": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-07-27": [],
   "2027-07-28": [],
   "2027-07-29": [],
   "2027-07-30": [],
   "2027-08-02": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-08-03": [],
   "2027-08-04": [],
   "2027-08-05": [],
   "2027-08-06": [],
   "2027-08-09": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-08-10": [],
   "2027-08-11": [],
   "2027-08-12": [],
   "2027-08-13": [],
   "2027-08-17": [],
   "2027-08-18": [],
   "2027-08-19": [],
   "2027-08-20": [],
   "2027-08-23": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-08-24": [],
   "2027-08-25": [],
   "2027-08-26": [],
   "2027-08-27": [],
   "2027-08-30": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-08-31": [],
   "2027-09-01": [],
   "2027-09-02": [],
   "2027-09-03": [],
   "2027-09-06": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-09-07": [],
   "2027-09-08": [],
   "2027-09-09": [],
   "2027-09-10": [],
   "2027-09-13": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-09-14": [],
   "2027-09-15": [],
   "2027-09-16": [],
   "2027-09-17": [],
   "2027-09-20": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-09-21": [],
   "2027-09-22": [],
   "2027-09-23": [],
   "2027-09-24": [],
   "2027-09-27": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-09-28": [],
   "2027-09-29": [],
   "2027-09-30": [],
   "2027-10-01": [],
   "2027-10-04": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-10-05": [],
   "2027-10-06": [],
   "2027-10-07": [],
   "2027-10-08": [],
   "2027-10-11": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-10-12": [],
   "2027-10-13": [],
   "2027-10-14": [],
   "2027-10-15": [],
   "2027-10-19": [],
   "2027-10-20": [],
   "2027-10-21": [],
   "2027-10-22": [],
   "2027-10-25": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-10-26": [],
   "2027-10-27": [],
   "2027-10-28": [],
   "2027-10-29": [],
   "2027-11-02": [],
   "2027-11-03": [],
   "2027-11-04": [],
   "2027-11-05": [],
   "2027-11-08": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-11-09": [],
   "2027-11-10": [],
   "2027-11-11": [],
   "2027-11-12": [],
   "2027-11-16": [],
   "2027-11-17": [],
   "2027-11-18": [],
   "2027-11-19": [],
   "2027-11-22": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-11-23": [],
   "2027-11-24": [],
   "2027-11-25": [],
   "2027-11-26": [],
   "2027-11-29": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comité de seguimiento territorial · Gabriel Cardona",
      "l": "Salas 1 y 2"
     }
    ]
   ],
   "2027-11-30": []
  },
  "Sala 3": {
   "2026-12-07": [],
   "2026-12-09": [
    [
     "08:00",
     "10:00",
     {
      "t": "Comite a seguimiento de contrato · Assiel tobias Pérez Romo",
      "l": "Sala 3"
     }
    ],
    [
     "10:00",
     "12:00",
     {
      "t": "comité de seguimiento cto 4600103253 · LAURA LOPEZ",
      "l": "Sala 3"
     }
    ],
    [
     "14:00",
     "17:00",
     {
      "t": "Reunión · Anyi Higuera",
      "l": "Sala 3"
     }
    ]
   ],
   "2026-12-10": [
    [
     "08:30",
     "10:00",
     {
      "t": "Espacio de atención y consulta  · María José Mosquera Martínez",
      "l": "Sala 3"
     }
    ],
    [
     "10:00",
     "11:30",
     {
      "t": "Inducción nuevos contratistas  · Jessica Carmona",
      "l": "Sala 3"
     }
    ],
    [
     "13:00",
     "16:00",
     {
      "t": "EAD: Evaluación de expedientes · Víctor Gonzalo Rendón Santamaría",
      "l": "Sala 3"
     }
    ]
   ],
   "2026-12-11": [
    [
     "09:00",
     "10:30",
     {
      "t": "Mesa de trabajo siclo tuta  · Brenda Montes",
      "l": "Sala 3"
     }
    ],
    [
     "14:00",
     "17:30",
     {
      "t": "N/A · Enercis cuesta Mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2026-12-14": [
    [
     "07:30",
     "12:00",
     {
      "t": "Fuera de servicio  · Enercis Cuesta Mosquera",
      "l": "Sala 3"
     }
    ],
    [
     "14:00",
     "17:30",
     {
      "t": "Fuera de servicio  ·  Enercis cuesta",
      "l": "Sala 3"
     }
    ]
   ],
   "2026-12-15": [
    [
     "07:30",
     "12:00",
     {
      "t": "Fuera de servicio  · enercis cuesta",
      "l": "Sala 3"
     }
    ],
    [
     "13:00",
     "17:30",
     {
      "t": "fuera de servicio  · enercis cuesta",
      "l": "Sala 3"
     }
    ]
   ],
   "2026-12-16": [
    [
     "07:30",
     "10:00",
     {
      "t": "fuera de servicio  · Enercis cuesta Mosquera",
      "l": "Sala 3"
     }
    ],
    [
     "10:00",
     "12:00",
     {
      "t": "N/A · ENERCIS CUESTA",
      "l": "Sala 3"
     }
    ],
    [
     "14:00",
     "17:30",
     {
      "t": "fuera de servicio  · ENERCIS CUESTA MOSQUERA",
      "l": "Sala 3"
     }
    ]
   ],
   "2026-12-17": [
    [
     "07:30",
     "17:30",
     {
      "t": "Fuera de servicio  · Enercis Cuesta Mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2026-12-18": [
    [
     "07:30",
     "17:30",
     {
      "t": "fuera de servicio  · enercis cuesta Mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2026-12-21": [
    [
     "07:30",
     "16:00",
     {
      "t": "N/A · enercis cuesta",
      "l": "Sala 3"
     }
    ]
   ],
   "2026-12-22": [
    [
     "07:30",
     "17:30",
     {
      "t": "N/A · ENERCIS CUESTA",
      "l": "Sala 3"
     }
    ]
   ],
   "2026-12-23": [
    [
     "07:30",
     "17:30",
     {
      "t": "Fuera de servicio · Enercis cuesta Mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2026-12-24": [],
   "2026-12-28": [
    [
     "07:30",
     "17:30",
     {
      "t": "fuera de servicio  · enercis cuesta mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2026-12-29": [
    [
     "07:30",
     "17:30",
     {
      "t": "fuera de servicio  · enercis cuesta mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2026-12-30": [
    [
     "07:30",
     "17:30",
     {
      "t": "fuera de servicio  · enercis cuesta mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2026-12-31": [],
   "2027-01-04": [
    [
     "07:30",
     "17:30",
     {
      "t": "fuera se servicio  · Enercis cuesta Mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2027-01-05": [
    [
     "07:30",
     "17:30",
     {
      "t": "Fuera de servicio  · Enercis cuesta Mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2027-01-06": [
    [
     "07:30",
     "17:30",
     {
      "t": "fuera de servicio  · enercis cuesta mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2027-01-07": [
    [
     "07:30",
     "17:30",
     {
      "t": "Fuera de servicio  · enercis cuesta mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2027-01-08": [
    [
     "07:30",
     "17:30",
     {
      "t": "Fuera de servicio  · Enercis Cuesta Mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2027-01-12": [
    [
     "07:30",
     "17:30",
     {
      "t": "fuera de servicio  · Enercis cuesta Mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2027-01-13": [
    [
     "07:30",
     "17:30",
     {
      "t": "fuera de servicio  · Enercis cuesta Mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2027-01-14": [
    [
     "07:30",
     "17:30",
     {
      "t": "fuera de servicio  · Enercis cuesta Mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2027-01-15": [
    [
     "07:30",
     "17:30",
     {
      "t": "fuera de servicio  · Enercis Cuesta Mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2027-01-18": [
    [
     "07:30",
     "17:30",
     {
      "t": "fuera de servicio  · Enercis cuesta Mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2027-01-19": [
    [
     "07:30",
     "17:30",
     {
      "t": "Fuera de servicio  · Enercis Cuesta Mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2027-01-20": [
    [
     "07:30",
     "17:30",
     {
      "t": "Fuera de servicio  · Enercis Cuesta Mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2027-01-21": [
    [
     "07:30",
     "17:30",
     {
      "t": "fuera de servicio  · enercis cuesta mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2027-01-22": [
    [
     "07:30",
     "17:30",
     {
      "t": "fuera de servicio  · Enercis Cuesta Mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2027-01-25": [
    [
     "07:30",
     "17:30",
     {
      "t": "fuera de servicio  · Enercis Cuesta Mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2027-01-26": [
    [
     "07:30",
     "17:30",
     {
      "t": "fuera de servicio  · Enercis cuesta Mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2027-01-27": [
    [
     "07:30",
     "17:30",
     {
      "t": "Fuera de servicio  · Enercis Cuesta Mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2027-01-28": [
    [
     "07:30",
     "17:30",
     {
      "t": "fuera de servicio  · Enercis Cuesta Mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2027-01-29": [
    [
     "07:30",
     "17:30",
     {
      "t": "Fuera de servicio  · Enercis Cuesta Mosquera",
      "l": "Sala 3"
     }
    ]
   ],
   "2027-02-01": [],
   "2027-02-02": [],
   "2027-02-03": [],
   "2027-02-04": [],
   "2027-02-05": [],
   "2027-02-08": [],
   "2027-02-09": [],
   "2027-02-10": [],
   "2027-02-11": [],
   "2027-02-12": [],
   "2027-02-15": [],
   "2027-02-16": [],
   "2027-02-17": [],
   "2027-02-18": [],
   "2027-02-19": [],
   "2027-02-22": [],
   "2027-02-23": [],
   "2027-02-24": [],
   "2027-02-25": [],
   "2027-02-26": [],
   "2027-03-01": [],
   "2027-03-02": [],
   "2027-03-03": [],
   "2027-03-04": [],
   "2027-03-05": [],
   "2027-03-08": [],
   "2027-03-09": [],
   "2027-03-10": [],
   "2027-03-11": [],
   "2027-03-12": [],
   "2027-03-15": [],
   "2027-03-16": [],
   "2027-03-17": [],
   "2027-03-18": [],
   "2027-03-19": [],
   "2027-03-23": [],
   "2027-03-24": [],
   "2027-03-29": [],
   "2027-03-30": [],
   "2027-03-31": [],
   "2027-04-01": [],
   "2027-04-02": [],
   "2027-04-05": [],
   "2027-04-06": [],
   "2027-04-07": [],
   "2027-04-08": [],
   "2027-04-09": [],
   "2027-04-12": [],
   "2027-04-13": [],
   "2027-04-14": [],
   "2027-04-15": [],
   "2027-04-16": [],
   "2027-04-19": [],
   "2027-04-20": [],
   "2027-04-21": [],
   "2027-04-22": [],
   "2027-04-23": [],
   "2027-04-26": [],
   "2027-04-27": [],
   "2027-04-28": [],
   "2027-04-29": [],
   "2027-04-30": [],
   "2027-05-03": [],
   "2027-05-04": [],
   "2027-05-05": [],
   "2027-05-06": [],
   "2027-05-07": [],
   "2027-05-11": [],
   "2027-05-12": [],
   "2027-05-13": [],
   "2027-05-14": [],
   "2027-05-17": [],
   "2027-05-18": [],
   "2027-05-19": [],
   "2027-05-20": [],
   "2027-05-21": [],
   "2027-05-24": [],
   "2027-05-25": [],
   "2027-05-26": [],
   "2027-05-27": [],
   "2027-05-28": [],
   "2027-06-01": [],
   "2027-06-02": [],
   "2027-06-03": [],
   "2027-06-04": [],
   "2027-06-08": [],
   "2027-06-09": [],
   "2027-06-10": [],
   "2027-06-11": [],
   "2027-06-14": [],
   "2027-06-15": [],
   "2027-06-16": [],
   "2027-06-17": [],
   "2027-06-18": [],
   "2027-06-21": [],
   "2027-06-22": [],
   "2027-06-23": [],
   "2027-06-24": [],
   "2027-06-25": [],
   "2027-06-28": [],
   "2027-06-29": [],
   "2027-06-30": [],
   "2027-07-01": [],
   "2027-07-02": [],
   "2027-07-06": [],
   "2027-07-07": [],
   "2027-07-08": [],
   "2027-07-09": [],
   "2027-07-12": [],
   "2027-07-13": [],
   "2027-07-14": [],
   "2027-07-15": [],
   "2027-07-16": [],
   "2027-07-19": [],
   "2027-07-21": [],
   "2027-07-22": [],
   "2027-07-23": [],
   "2027-07-26": [],
   "2027-07-27": [],
   "2027-07-28": [],
   "2027-07-29": [],
   "2027-07-30": [],
   "2027-08-02": [],
   "2027-08-03": [],
   "2027-08-04": [],
   "2027-08-05": [],
   "2027-08-06": [],
   "2027-08-09": [],
   "2027-08-10": [],
   "2027-08-11": [],
   "2027-08-12": [],
   "2027-08-13": [],
   "2027-08-17": [],
   "2027-08-18": [],
   "2027-08-19": [],
   "2027-08-20": [],
   "2027-08-23": [],
   "2027-08-24": [],
   "2027-08-25": [],
   "2027-08-26": [],
   "2027-08-27": [],
   "2027-08-30": [],
   "2027-08-31": [],
   "2027-09-01": [],
   "2027-09-02": [],
   "2027-09-03": [],
   "2027-09-06": [],
   "2027-09-07": [],
   "2027-09-08": [],
   "2027-09-09": [],
   "2027-09-10": [],
   "2027-09-13": [],
   "2027-09-14": [],
   "2027-09-15": [],
   "2027-09-16": [],
   "2027-09-17": [],
   "2027-09-20": [],
   "2027-09-21": [],
   "2027-09-22": [],
   "2027-09-23": [],
   "2027-09-24": [],
   "2027-09-27": [],
   "2027-09-28": [],
   "2027-09-29": [],
   "2027-09-30": [],
   "2027-10-01": [],
   "2027-10-04": [],
   "2027-10-05": [],
   "2027-10-06": [],
   "2027-10-07": [],
   "2027-10-08": [],
   "2027-10-11": [],
   "2027-10-12": [],
   "2027-10-13": [],
   "2027-10-14": [],
   "2027-10-15": [],
   "2027-10-19": [],
   "2027-10-20": [],
   "2027-10-21": [],
   "2027-10-22": [],
   "2027-10-25": [],
   "2027-10-26": [],
   "2027-10-27": [],
   "2027-10-28": [],
   "2027-10-29": [],
   "2027-11-02": [],
   "2027-11-03": [],
   "2027-11-04": [],
   "2027-11-05": [],
   "2027-11-08": [],
   "2027-11-09": [],
   "2027-11-10": [],
   "2027-11-11": [],
   "2027-11-12": [],
   "2027-11-16": [],
   "2027-11-17": [],
   "2027-11-18": [],
   "2027-11-19": [],
   "2027-11-22": [],
   "2027-11-23": [],
   "2027-11-24": [],
   "2027-11-25": [],
   "2027-11-26": [],
   "2027-11-29": [],
   "2027-11-30": []
  },
  "Sala 5": {
   "2026-12-07": [],
   "2026-12-09": [
    [
     "08:00",
     "17:00",
     {
      "t": "Reserva · Deiby Valencia Salgado",
      "l": "Sala 5",
      "k": "i"
     }
    ]
   ],
   "2026-12-10": [
    [
     "08:00",
     "10:00",
     {
      "t": "Reunión componente vial y seguimiento a contrato de seguimiento No 4600108587 de 2026 · LILIANA PATRICIA GARCIA GOMEZ",
      "l": "Sala 5"
     }
    ],
    [
     "10:00",
     "12:00",
     {
      "t": "Comité de seguimiento cto 4600108611 · LAURA LOPEZ",
      "l": "Sala 5"
     }
    ],
    [
     "14:00",
     "17:00",
     {
      "t": "Comité de Silvicultura · Anyi Higuera",
      "l": "Sala 5"
     }
    ]
   ],
   "2026-12-11": [
    [
     "14:00",
     "17:00",
     {
      "t": "Reunión Ambiental · Anyi Higuera",
      "l": "Sala 5"
     }
    ]
   ],
   "2026-12-14": [
    [
     "08:00",
     "12:00",
     {
      "t": "Mesa de trabajo contrato  4600107714 de 2026 · MARIA ELENA MORALES HERNANDEZ",
      "l": "Sala 5"
     }
    ],
    [
     "14:00",
     "16:00",
     {
      "t": "Mesa tecnica · Mónica espinosa",
      "l": "Sala 5"
     }
    ]
   ],
   "2026-12-15": [
    [
     "08:00",
     "12:00",
     {
      "t": "comite  de trabajo · MARIA ELENA MORALES HERNANDEZ",
      "l": "Sala 5"
     }
    ],
    [
     "13:00",
     "16:00",
     {
      "t": "EAD: Evaluación Expedientes. · Víctor Gonzlo Rendon S",
      "l": "Sala 5"
     }
    ]
   ],
   "2026-12-16": [
    [
     "08:30",
     "12:00",
     {
      "t": "Comite seguimiento a contrato · Assiel Perez",
      "l": "Sala 5"
     }
    ]
   ],
   "2026-12-17": [
    [
     "13:00",
     "16:00",
     {
      "t": "EAD: Evaluación estado expediente. · Victor Gonzalo Rendon S.",
      "l": "Sala 5"
     }
    ]
   ],
   "2026-12-18": [],
   "2026-12-21": [],
   "2026-12-22": [
    [
     "08:00",
     "12:00",
     {
      "t": "Seguimiento Gerencial Proyecto Metro del a 80 · Luisa Fernanda Bedoya Rojas",
      "l": "Sala 5"
     }
    ]
   ],
   "2026-12-23": [],
   "2026-12-24": [],
   "2026-12-28": [],
   "2026-12-29": [],
   "2026-12-30": [],
   "2026-12-31": [],
   "2027-01-04": [],
   "2027-01-05": [],
   "2027-01-06": [],
   "2027-01-07": [],
   "2027-01-08": [],
   "2027-01-12": [],
   "2027-01-13": [],
   "2027-01-14": [],
   "2027-01-15": [],
   "2027-01-18": [],
   "2027-01-19": [],
   "2027-01-20": [],
   "2027-01-21": [],
   "2027-01-22": [],
   "2027-01-25": [],
   "2027-01-26": [],
   "2027-01-27": [],
   "2027-01-28": [],
   "2027-01-29": [],
   "2027-02-01": [],
   "2027-02-02": [],
   "2027-02-03": [],
   "2027-02-04": [],
   "2027-02-05": [],
   "2027-02-08": [],
   "2027-02-09": [],
   "2027-02-10": [],
   "2027-02-11": [],
   "2027-02-12": [],
   "2027-02-15": [],
   "2027-02-16": [],
   "2027-02-17": [],
   "2027-02-18": [],
   "2027-02-19": [],
   "2027-02-22": [],
   "2027-02-23": [],
   "2027-02-24": [],
   "2027-02-25": [],
   "2027-02-26": [],
   "2027-03-01": [],
   "2027-03-02": [],
   "2027-03-03": [],
   "2027-03-04": [],
   "2027-03-05": [],
   "2027-03-08": [],
   "2027-03-09": [],
   "2027-03-10": [],
   "2027-03-11": [],
   "2027-03-12": [],
   "2027-03-15": [],
   "2027-03-16": [],
   "2027-03-17": [],
   "2027-03-18": [],
   "2027-03-19": [],
   "2027-03-23": [],
   "2027-03-24": [],
   "2027-03-29": [],
   "2027-03-30": [],
   "2027-03-31": [],
   "2027-04-01": [],
   "2027-04-02": [],
   "2027-04-05": [],
   "2027-04-06": [],
   "2027-04-07": [],
   "2027-04-08": [],
   "2027-04-09": [],
   "2027-04-12": [],
   "2027-04-13": [],
   "2027-04-14": [],
   "2027-04-15": [],
   "2027-04-16": [],
   "2027-04-19": [],
   "2027-04-20": [],
   "2027-04-21": [],
   "2027-04-22": [],
   "2027-04-23": [],
   "2027-04-26": [],
   "2027-04-27": [],
   "2027-04-28": [],
   "2027-04-29": [],
   "2027-04-30": [],
   "2027-05-03": [],
   "2027-05-04": [],
   "2027-05-05": [],
   "2027-05-06": [],
   "2027-05-07": [],
   "2027-05-11": [],
   "2027-05-12": [],
   "2027-05-13": [],
   "2027-05-14": [],
   "2027-05-17": [],
   "2027-05-18": [],
   "2027-05-19": [],
   "2027-05-20": [],
   "2027-05-21": [],
   "2027-05-24": [],
   "2027-05-25": [],
   "2027-05-26": [],
   "2027-05-27": [],
   "2027-05-28": [],
   "2027-06-01": [],
   "2027-06-02": [],
   "2027-06-03": [],
   "2027-06-04": [],
   "2027-06-08": [],
   "2027-06-09": [],
   "2027-06-10": [],
   "2027-06-11": [],
   "2027-06-14": [],
   "2027-06-15": [],
   "2027-06-16": [],
   "2027-06-17": [],
   "2027-06-18": [],
   "2027-06-21": [],
   "2027-06-22": [],
   "2027-06-23": [],
   "2027-06-24": [],
   "2027-06-25": [],
   "2027-06-28": [],
   "2027-06-29": [],
   "2027-06-30": [],
   "2027-07-01": [],
   "2027-07-02": [],
   "2027-07-06": [],
   "2027-07-07": [],
   "2027-07-08": [],
   "2027-07-09": [],
   "2027-07-12": [],
   "2027-07-13": [],
   "2027-07-14": [],
   "2027-07-15": [],
   "2027-07-16": [],
   "2027-07-19": [],
   "2027-07-21": [],
   "2027-07-22": [],
   "2027-07-23": [],
   "2027-07-26": [],
   "2027-07-27": [],
   "2027-07-28": [],
   "2027-07-29": [],
   "2027-07-30": [],
   "2027-08-02": [],
   "2027-08-03": [],
   "2027-08-04": [],
   "2027-08-05": [],
   "2027-08-06": [],
   "2027-08-09": [],
   "2027-08-10": [],
   "2027-08-11": [],
   "2027-08-12": [],
   "2027-08-13": [],
   "2027-08-17": [],
   "2027-08-18": [],
   "2027-08-19": [],
   "2027-08-20": [],
   "2027-08-23": [],
   "2027-08-24": [],
   "2027-08-25": [],
   "2027-08-26": [],
   "2027-08-27": [],
   "2027-08-30": [],
   "2027-08-31": [],
   "2027-09-01": [],
   "2027-09-02": [],
   "2027-09-03": [],
   "2027-09-06": [],
   "2027-09-07": [],
   "2027-09-08": [],
   "2027-09-09": [],
   "2027-09-10": [],
   "2027-09-13": [],
   "2027-09-14": [],
   "2027-09-15": [],
   "2027-09-16": [],
   "2027-09-17": [],
   "2027-09-20": [],
   "2027-09-21": [],
   "2027-09-22": [],
   "2027-09-23": [],
   "2027-09-24": [],
   "2027-09-27": [],
   "2027-09-28": [],
   "2027-09-29": [],
   "2027-09-30": [],
   "2027-10-01": [],
   "2027-10-04": [],
   "2027-10-05": [],
   "2027-10-06": [],
   "2027-10-07": [],
   "2027-10-08": [],
   "2027-10-11": [],
   "2027-10-12": [],
   "2027-10-13": [],
   "2027-10-14": [],
   "2027-10-15": [],
   "2027-10-19": [],
   "2027-10-20": [],
   "2027-10-21": [],
   "2027-10-22": [],
   "2027-10-25": [],
   "2027-10-26": [],
   "2027-10-27": [],
   "2027-10-28": [],
   "2027-10-29": [],
   "2027-11-02": [],
   "2027-11-03": [],
   "2027-11-04": [],
   "2027-11-05": [],
   "2027-11-08": [],
   "2027-11-09": [],
   "2027-11-10": [],
   "2027-11-11": [],
   "2027-11-12": [],
   "2027-11-16": [],
   "2027-11-17": [],
   "2027-11-18": [],
   "2027-11-19": [],
   "2027-11-22": [],
   "2027-11-23": [],
   "2027-11-24": [],
   "2027-11-25": [],
   "2027-11-26": [],
   "2027-11-29": [],
   "2027-11-30": []
  }
 },
 "errores": {}
};
