// Recorrido 360 · editado el 3/12/2026, 6:34:47 p.m.
// norte = hacia dónde (en grados, 0 = norte, 90 = este) mira el centro de la foto. null = falta orientar.
// Las flechas se calculan solas con lat/lng y norte. Un camino con "yaw" usa ese valor fijo.
const VERSION_DATOS = '1796344487874';
const INICIO = 'p243';
const PUNTOS = [
 {
  "id": "p001",
  "nombre": "GRADAS_AMERICANO_DOS",
  "foto": "panoramas/IMG_20261107_121358_00_merged.jpg",
  "lat": 19.5828889,
  "lng": -99.2806389,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-07 12:13",
  "descripcion": "",
  "caminos": [
   {
    "a": "p002",
    "yaw": 84.3
   }
  ]
 },
 {
  "id": "p002",
  "nombre": "CAMINO_GRADAS_DOS",
  "foto": "panoramas/IMG_20261107_121925_00_merged.jpg",
  "lat": 19.5828333,
  "lng": -99.2810833,
  "angulo": 360,
  "norte": 85,
  "fecha": "2026-11-07 12:19",
  "descripcion": "",
  "caminos": [
   {
    "a": "p004",
    "yaw": -177.5
   },
   {
    "a": "p001"
   }
  ]
 },
 {
  "id": "p003",
  "nombre": "GRADAS_AMERICANO",
  "foto": "panoramas/IMG_20261107_122256_00_merged.jpg",
  "lat": 19.5827778,
  "lng": -99.2813056,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-07 12:22",
  "descripcion": "",
  "caminos": [
   {
    "a": "p004",
    "yaw": -17.2
   }
  ]
 },
 {
  "id": "p004",
  "nombre": "CAMINO_AMERICANO_DOS",
  "foto": "panoramas/IMG_20261107_122602_00_merged.jpg",
  "lat": 19.5828611,
  "lng": -99.2819444,
  "angulo": 360,
  "norte": 275,
  "fecha": "2026-11-07 12:26",
  "descripcion": "",
  "caminos": [
   {
    "a": "p005"
   },
   {
    "a": "p003",
    "yaw": -164.7
   },
   {
    "a": "p002"
   }
  ]
 },
 {
  "id": "p005",
  "nombre": "CAMINO_AMERICANO_UNO",
  "foto": "panoramas/IMG_20261107_122839_00_merged.jpg",
  "lat": 19.5829722,
  "lng": -99.2824722,
  "angulo": 360,
  "norte": 272.4,
  "fecha": "2026-11-07 12:28",
  "descripcion": "",
  "caminos": [
   {
    "a": "p006"
   },
   {
    "a": "p004"
   }
  ]
 },
 {
  "id": "p006",
  "nombre": "CAMINO_AMERICANO",
  "foto": "panoramas/IMG_20261107_123041_00_merged.jpg",
  "lat": 19.5830278,
  "lng": -99.2832222,
  "angulo": 360,
  "norte": 277.4,
  "fecha": "2026-11-07 12:30",
  "descripcion": "",
  "caminos": [
   {
    "a": "p007",
    "yaw": 85.3
   },
   {
    "a": "p005"
   },
   {
    "a": "p161",
    "yaw": 1.2
   }
  ]
 },
 {
  "id": "p007",
  "nombre": "VESTIDORES_DEPORTES",
  "foto": "panoramas/IMG_20261107_123204_00_merged.jpg",
  "lat": 19.5831667,
  "lng": -99.2833333,
  "angulo": 360,
  "norte": 206.3,
  "fecha": "2026-11-07 12:32",
  "descripcion": "",
  "caminos": [
   {
    "a": "p009"
   },
   {
    "a": "p008"
   },
   {
    "a": "p006",
    "yaw": -33.8
   }
  ]
 },
 {
  "id": "p008",
  "nombre": "CANCHAS_FUT",
  "foto": "panoramas/IMG_20261107_123918_00_merged.jpg",
  "lat": 19.5834444,
  "lng": -99.2831944,
  "angulo": 360,
  "norte": 295.9,
  "fecha": "2026-11-07 12:39",
  "descripcion": "",
  "caminos": [
   {
    "a": "p009"
   },
   {
    "a": "p007"
   }
  ]
 },
 {
  "id": "p009",
  "nombre": "CAMINO_VESTIDORES",
  "foto": "panoramas/IMG_20261107_124435_00_merged.jpg",
  "lat": 19.5833889,
  "lng": -99.2835,
  "angulo": 360,
  "norte": 153.8,
  "fecha": "2026-11-07 12:44",
  "descripcion": "",
  "caminos": [
   {
    "a": "p008"
   },
   {
    "a": "p011"
   },
   {
    "a": "p007",
    "yaw": -21
   }
  ]
 },
 {
  "id": "p010",
  "nombre": "Punto 10",
  "foto": "panoramas/IMG_20261107_125307_00_merged.jpg",
  "lat": 19.5836667,
  "lng": -99.2837222,
  "angulo": 360,
  "norte": 14.7,
  "fecha": "2026-11-07 12:53",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p011",
  "nombre": "GIMNASIO",
  "foto": "panoramas/IMG_20261107_125358_00_merged.jpg",
  "lat": 19.5836667,
  "lng": -99.2837222,
  "angulo": 360,
  "norte": 14.9,
  "fecha": "2026-11-07 12:53",
  "descripcion": "",
  "caminos": [
   {
    "a": "p012"
   },
   {
    "a": "p009"
   }
  ]
 },
 {
  "id": "p012",
  "nombre": "PLACA_GIMNASIO",
  "foto": "panoramas/IMG_20261107_125621_00_merged.jpg",
  "lat": 19.5837222,
  "lng": -99.2838333,
  "angulo": 360,
  "norte": 196.8,
  "fecha": "2026-11-07 12:56",
  "descripcion": "",
  "caminos": [
   {
    "a": "p013"
   },
   {
    "a": "p011",
    "yaw": -50.6
   }
  ]
 },
 {
  "id": "p013",
  "nombre": "CAMINO_CANCHAS_DOS",
  "foto": "panoramas/IMG_20261107_125909_00_merged.jpg",
  "lat": 19.5839444,
  "lng": -99.2839722,
  "angulo": 360,
  "norte": 127.9,
  "fecha": "2026-11-07 12:59",
  "descripcion": "",
  "caminos": [
   {
    "a": "p015"
   },
   {
    "a": "p014",
    "yaw": 69.3
   },
   {
    "a": "p012",
    "yaw": 11.4
   }
  ]
 },
 {
  "id": "p014",
  "nombre": "INTERIOR_BASQUET_DOS",
  "foto": "panoramas/IMG_20261107_130059_00_merged.jpg",
  "lat": 19.5836111,
  "lng": -99.2840278,
  "angulo": 360,
  "norte": 186.8,
  "fecha": "2026-11-07 13:00",
  "descripcion": "",
  "caminos": [
   {
    "a": "p013"
   }
  ]
 },
 {
  "id": "p015",
  "nombre": "CAMINO_CANCHAS_UNO",
  "foto": "panoramas/IMG_20261107_130354_00_merged.jpg",
  "lat": 19.5841111,
  "lng": -99.2841389,
  "angulo": 360,
  "norte": 165.7,
  "fecha": "2026-11-07 13:03",
  "descripcion": "",
  "caminos": [
   {
    "a": "p157",
    "yaw": 70.1
   },
   {
    "a": "p016"
   },
   {
    "a": "p013",
    "yaw": -26.5
   }
  ]
 },
 {
  "id": "p016",
  "nombre": "BÁSQUET_UNO",
  "foto": "panoramas/IMG_20261107_130601_00_merged.jpg",
  "lat": 19.5843056,
  "lng": -99.2843056,
  "angulo": 360,
  "norte": 31.3,
  "fecha": "2026-11-07 13:06",
  "descripcion": "",
  "caminos": [
   {
    "a": "p156",
    "yaw": -160.7
   },
   {
    "a": "p015",
    "yaw": 109.8
   }
  ]
 },
 {
  "id": "p017",
  "nombre": "ZONA_IZQ_BIBLIOTECA",
  "foto": "panoramas/IMG_20261107_130729_00_merged.jpg",
  "lat": 19.5843056,
  "lng": -99.2844444,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-07 13:07",
  "descripcion": "",
  "caminos": [
   {
    "a": "p018"
   },
   {
    "a": "p156",
    "yaw": -116.5
   }
  ]
 },
 {
  "id": "p018",
  "nombre": "BIBLIOTECA",
  "foto": "panoramas/IMG_20261107_130858_00_merged.jpg",
  "lat": 19.5843611,
  "lng": -99.2846111,
  "angulo": 360,
  "norte": 208.4,
  "fecha": "2026-11-07 13:08",
  "descripcion": "",
  "caminos": [
   {
    "a": "p147",
    "yaw": -10.5
   },
   {
    "a": "p017"
   },
   {
    "a": "p019"
   }
  ]
 },
 {
  "id": "p019",
  "nombre": "Punto 19",
  "foto": "panoramas/IMG_20261107_131114_00_merged.jpg",
  "lat": 19.5845,
  "lng": -99.2845278,
  "angulo": 360,
  "norte": 166.8,
  "fecha": "2026-11-07 13:11",
  "descripcion": "",
  "caminos": [
   {
    "a": "p018"
   },
   {
    "a": "p020"
   }
  ]
 },
 {
  "id": "p020",
  "nombre": "Punto 20",
  "foto": "panoramas/IMG_20261107_131323_00_merged.jpg",
  "lat": 19.584624,
  "lng": -99.2846073,
  "angulo": 360,
  "norte": 176.4,
  "fecha": "2026-11-07 13:13",
  "descripcion": "",
  "caminos": [
   {
    "a": "p019"
   },
   {
    "a": "p192"
   },
   {
    "a": "p194"
   },
   {
    "a": "p021"
   }
  ]
 },
 {
  "id": "p021",
  "nombre": "Punto 21",
  "foto": "panoramas/IMG_20261107_131542_00_merged.jpg",
  "lat": 19.5847326,
  "lng": -99.2844303,
  "angulo": 360,
  "norte": 299,
  "fecha": "2026-11-07 13:15",
  "descripcion": "",
  "caminos": [
   {
    "a": "p022"
   },
   {
    "a": "p020"
   }
  ]
 },
 {
  "id": "p022",
  "nombre": "Punto 22",
  "foto": "panoramas/IMG_20261107_131733_00_merged.jpg",
  "lat": 19.5848889,
  "lng": -99.28425,
  "angulo": 360,
  "norte": 93.2,
  "fecha": "2026-11-07 13:17",
  "descripcion": "",
  "caminos": [
   {
    "a": "p024"
   },
   {
    "a": "p021"
   }
  ]
 },
 {
  "id": "p023",
  "nombre": "Punto 23",
  "foto": "panoramas/IMG_20261107_131924_00_merged.jpg",
  "lat": 19.5850833,
  "lng": -99.2842778,
  "angulo": 360,
  "norte": 234.4,
  "fecha": "2026-11-07 13:19",
  "descripcion": "",
  "caminos": [
   {
    "a": "p024"
   },
   {
    "a": "p146"
   }
  ]
 },
 {
  "id": "p024",
  "nombre": "Punto 24",
  "foto": "panoramas/IMG_20261107_132056_00_merged.jpg",
  "lat": 19.585,
  "lng": -99.2841111,
  "angulo": 360,
  "norte": 90.9,
  "fecha": "2026-11-07 13:20",
  "descripcion": "",
  "caminos": [
   {
    "a": "p025"
   },
   {
    "a": "p023"
   },
   {
    "a": "p022"
   }
  ]
 },
 {
  "id": "p025",
  "nombre": "Punto 25",
  "foto": "panoramas/IMG_20261107_132226_00_merged.jpg",
  "lat": 19.5851382,
  "lng": -99.2839515,
  "angulo": 360,
  "norte": 56,
  "fecha": "2026-11-07 13:22",
  "descripcion": "",
  "caminos": [
   {
    "a": "p026"
   },
   {
    "a": "p024"
   }
  ]
 },
 {
  "id": "p026",
  "nombre": "Punto 26",
  "foto": "panoramas/IMG_20261107_132343_00_merged.jpg",
  "lat": 19.5851888,
  "lng": -99.2838898,
  "angulo": 360,
  "norte": 272,
  "fecha": "2026-11-07 13:23",
  "descripcion": "",
  "caminos": [
   {
    "a": "p238"
   },
   {
    "a": "p025"
   },
   {
    "a": "p027"
   }
  ]
 },
 {
  "id": "p027",
  "nombre": "Punto 27",
  "foto": "panoramas/IMG_20261107_132522_00_merged.jpg",
  "lat": 19.5853682,
  "lng": -99.2836565,
  "angulo": 360,
  "norte": 54,
  "fecha": "2026-11-07 13:25",
  "descripcion": "",
  "caminos": [
   {
    "a": "p026"
   },
   {
    "a": "p028"
   }
  ]
 },
 {
  "id": "p028",
  "nombre": "Punto 28",
  "foto": "panoramas/IMG_20261107_132714_00_merged.jpg",
  "lat": 19.585449,
  "lng": -99.2834955,
  "angulo": 360,
  "norte": 238,
  "orientada": true,
  "fecha": "2026-11-07 13:27",
  "descripcion": "",
  "caminos": [
   {
    "a": "p230"
   },
   {
    "a": "p236"
   },
   {
    "a": "p027"
   },
   {
    "a": "p029"
   }
  ]
 },
 {
  "id": "p029",
  "nombre": "Punto 29",
  "foto": "panoramas/IMG_20261107_132826_00_merged.jpg",
  "lat": 19.5853783,
  "lng": -99.2834473,
  "angulo": 360,
  "norte": 168,
  "fecha": "2026-11-07 13:28",
  "descripcion": "",
  "caminos": [
   {
    "a": "p028"
   },
   {
    "a": "p030"
   }
  ]
 },
 {
  "id": "p030",
  "nombre": "Punto 30",
  "foto": "panoramas/IMG_20261107_132956_00_merged.jpg",
  "lat": 19.5853252,
  "lng": -99.2833909,
  "angulo": 360,
  "norte": 192.3,
  "fecha": "2026-11-07 13:29",
  "descripcion": "",
  "caminos": [
   {
    "a": "p029"
   },
   {
    "a": "p031"
   }
  ]
 },
 {
  "id": "p031",
  "nombre": "Punto 31",
  "foto": "panoramas/IMG_20261107_133107_00_merged.jpg",
  "lat": 19.5852797,
  "lng": -99.28334,
  "angulo": 360,
  "norte": 192,
  "revisar": true,
  "fecha": "2026-11-07 13:31",
  "descripcion": "",
  "caminos": [
   {
    "a": "p030"
   },
   {
    "a": "p209"
   },
   {
    "a": "p032"
   }
  ]
 },
 {
  "id": "p032",
  "nombre": "Punto 32",
  "foto": "panoramas/IMG_20261107_133306_00_merged.jpg",
  "lat": 19.5852166,
  "lng": -99.283281,
  "angulo": 360,
  "norte": 336.1,
  "fecha": "2026-11-07 13:33",
  "descripcion": "",
  "caminos": [
   {
    "a": "p031"
   },
   {
    "a": "p033"
   }
  ]
 },
 {
  "id": "p033",
  "nombre": "Punto 33",
  "foto": "panoramas/IMG_20261107_133440_00_merged.jpg",
  "lat": 19.5851483,
  "lng": -99.2832327,
  "angulo": 360,
  "norte": 274.5,
  "fecha": "2026-11-07 13:34",
  "descripcion": "",
  "caminos": [
   {
    "a": "p032"
   },
   {
    "a": "p034"
   },
   {
    "a": "p035"
   }
  ]
 },
 {
  "id": "p034",
  "nombre": "Edificio E",
  "foto": "panoramas/IMG_20261107_133616_00_merged.jpg",
  "lat": 19.5850801,
  "lng": -99.283171,
  "angulo": 360,
  "norte": 133,
  "fecha": "2026-11-07 13:36",
  "descripcion": "Laboratorio de Arquitectura de Computadoras, Sala de Juicios Orales, Laboratorio de Ingeniería Industrial",
  "caminos": [
   {
    "a": "p033"
   },
   {
    "a": "p035"
   },
   {
    "a": "p051"
   },
   {
    "a": "p172",
    "yaw": 91.3
   }
  ]
 },
 {
  "id": "p035",
  "nombre": "Punto 35",
  "foto": "panoramas/IMG_20261107_133732_00_merged.jpg",
  "lat": 19.5851205,
  "lng": -99.2831066,
  "angulo": 360,
  "norte": 251.8,
  "fecha": "2026-11-07 13:37",
  "descripcion": "",
  "caminos": [
   {
    "a": "p033"
   },
   {
    "a": "p034"
   },
   {
    "a": "p036"
   }
  ]
 },
 {
  "id": "p036",
  "nombre": "Edificio D",
  "foto": "panoramas/IMG_20261107_133839_00_merged.jpg",
  "lat": 19.5852241,
  "lng": -99.2829618,
  "angulo": 360,
  "norte": 80,
  "fecha": "2026-11-07 13:38",
  "descripcion": "Laboratorios Digitales de Idiomas (DAL), CELE, Movilidad Estudiantil.",
  "caminos": [
   {
    "a": "p035"
   },
   {
    "a": "p207"
   },
   {
    "a": "p037"
   },
   {
    "a": "p082"
   }
  ]
 },
 {
  "id": "p037",
  "nombre": "Punto 37",
  "foto": "panoramas/IMG_20261107_143728_00_merged.jpg",
  "lat": 19.5853429,
  "lng": -99.2827982,
  "angulo": 360,
  "norte": 81,
  "fecha": "2026-11-07 14:37",
  "descripcion": "",
  "caminos": [
   {
    "a": "p036"
   },
   {
    "a": "p040"
   },
   {
    "a": "p038"
   }
  ]
 },
 {
  "id": "p038",
  "nombre": "",
  "foto": "panoramas/IMG_20261107_143842_00_merged.jpg",
  "lat": 19.5853505,
  "lng": -99.2827043,
  "angulo": 360,
  "norte": 85,
  "fecha": "2026-11-07 14:38",
  "descripcion": "Desarrollo Empresarial",
  "caminos": [
   {
    "a": "p037"
   },
   {
    "a": "p040"
   },
   {
    "a": "p039"
   }
  ]
 },
 {
  "id": "p039",
  "nombre": "Incubadora De Negocios",
  "foto": "panoramas/IMG_20261107_143932_00_merged.jpg",
  "lat": 19.5853379,
  "lng": -99.2826211,
  "angulo": 360,
  "norte": 109,
  "revisar": true,
  "fecha": "2026-11-07 14:39",
  "descripcion": "",
  "caminos": [
   {
    "a": "p038"
   }
  ]
 },
 {
  "id": "p040",
  "nombre": "Punto 40",
  "foto": "panoramas/IMG_20261107_144137_00_merged.jpg",
  "lat": 19.5852166,
  "lng": -99.2826802,
  "angulo": 360,
  "norte": 89,
  "fecha": "2026-11-07 14:41",
  "descripcion": "",
  "caminos": [
   {
    "a": "p037"
   },
   {
    "a": "p041"
   },
   {
    "a": "p038"
   },
   {
    "a": "p052",
    "yaw": 0.9
   }
  ]
 },
 {
  "id": "p041",
  "nombre": "Punto 41",
  "foto": "panoramas/IMG_20261107_144244_00_merged.jpg",
  "lat": 19.5850599,
  "lng": -99.2825595,
  "angulo": 360,
  "norte": 202,
  "fecha": "2026-11-07 14:42",
  "descripcion": "",
  "caminos": [
   {
    "a": "p040"
   },
   {
    "a": "p047"
   },
   {
    "a": "p042"
   },
   {
    "a": "p052",
    "yaw": -175.4
   }
  ]
 },
 {
  "id": "p042",
  "nombre": "Punto 42",
  "foto": "panoramas/IMG_20261107_144346_00_merged.jpg",
  "lat": 19.5849815,
  "lng": -99.2825004,
  "angulo": 360,
  "norte": 159,
  "fecha": "2026-11-07 14:43",
  "descripcion": "",
  "caminos": [
   {
    "a": "p041"
   },
   {
    "a": "p043"
   }
  ]
 },
 {
  "id": "p043",
  "nombre": "Punto 43",
  "foto": "panoramas/IMG_20261107_144524_00_merged.jpg",
  "lat": 19.5849462,
  "lng": -99.2824548,
  "angulo": 360,
  "norte": 57.3,
  "fecha": "2026-11-07 14:45",
  "descripcion": "",
  "caminos": [
   {
    "a": "p042"
   },
   {
    "a": "p044"
   },
   {
    "a": "p046"
   }
  ]
 },
 {
  "id": "p044",
  "nombre": "Punto 44",
  "foto": "panoramas/IMG_20261107_144611_00_merged.jpg",
  "lat": 19.5848893,
  "lng": -99.2824642,
  "angulo": 360,
  "norte": 229.1,
  "fecha": "2026-11-07 14:46",
  "descripcion": "",
  "caminos": [
   {
    "a": "p043"
   },
   {
    "a": "p045"
   }
  ]
 },
 {
  "id": "p045",
  "nombre": "Punto 45",
  "foto": "panoramas/IMG_20261107_144703_00_merged.jpg",
  "lat": 19.5848729,
  "lng": -99.2824133,
  "angulo": 360,
  "norte": 89.6,
  "fecha": "2026-11-07 14:47",
  "descripcion": "",
  "caminos": [
   {
    "a": "p044"
   },
   {
    "a": "p046"
   }
  ]
 },
 {
  "id": "p046",
  "nombre": "Entrada ED-F",
  "foto": "panoramas/IMG_20261107_144758_00_merged.jpg",
  "lat": 19.5849361,
  "lng": -99.2823985,
  "angulo": 360,
  "norte": 11.8,
  "fecha": "2026-11-07 14:47",
  "descripcion": "",
  "caminos": [
   {
    "a": "p043"
   },
   {
    "a": "p045"
   },
   {
    "a": "p171",
    "yaw": 44.9
   },
   {
    "a": "p200",
    "yaw": 84.8
   }
  ]
 },
 {
  "id": "p047",
  "nombre": "Punto 47",
  "foto": "panoramas/IMG_20261107_144940_00_merged.jpg",
  "lat": 19.584974,
  "lng": -99.282656,
  "angulo": 360,
  "norte": 270,
  "fecha": "2026-11-07 14:49",
  "descripcion": "",
  "caminos": [
   {
    "a": "p041"
   },
   {
    "a": "p048"
   }
  ]
 },
 {
  "id": "p048",
  "nombre": "Punto 48",
  "foto": "panoramas/IMG_20261107_145048_00_merged.jpg",
  "lat": 19.5849167,
  "lng": -99.2828611,
  "angulo": 360,
  "norte": 262,
  "fecha": "2026-11-07 14:50",
  "descripcion": "",
  "caminos": [
   {
    "a": "p047"
   },
   {
    "a": "p049"
   }
  ]
 },
 {
  "id": "p049",
  "nombre": "Punto 49",
  "foto": "panoramas/IMG_20261107_145201_00_merged.jpg",
  "lat": 19.5848333,
  "lng": -99.283,
  "angulo": 360,
  "norte": 200.7,
  "fecha": "2026-11-07 14:52",
  "descripcion": "",
  "caminos": [
   {
    "a": "p048"
   },
   {
    "a": "p051"
   },
   {
    "a": "p050"
   }
  ]
 },
 {
  "id": "p050",
  "nombre": "Punto 50",
  "foto": "panoramas/IMG_20261107_145303_00_merged.jpg",
  "lat": 19.5847516,
  "lng": -99.2831013,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-07 14:53",
  "descripcion": "",
  "caminos": [
   {
    "a": "p049"
   }
  ]
 },
 {
  "id": "p051",
  "nombre": "Punto 51",
  "foto": "panoramas/IMG_20261107_145416_00_merged.jpg",
  "lat": 19.5849815,
  "lng": -99.2830986,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-07 14:54",
  "descripcion": "",
  "caminos": [
   {
    "a": "p034"
   },
   {
    "a": "p049"
   }
  ]
 },
 {
  "id": "p052",
  "nombre": "Estacionamiento ED-F",
  "foto": "panoramas/IMG_20261107_145637_00_merged.jpg",
  "lat": 19.5851667,
  "lng": -99.2825,
  "angulo": 360,
  "norte": 152.4,
  "fecha": "2026-11-07 14:56",
  "descripcion": "",
  "caminos": [
   {
    "a": "p040",
    "yaw": 136.6
   },
   {
    "a": "p041",
    "yaw": 46.8
   },
   {
    "a": "p053"
   }
  ]
 },
 {
  "id": "p053",
  "nombre": "Punto 53",
  "foto": "panoramas/IMG_20261107_145758_00_167.jpg",
  "lat": 19.5852778,
  "lng": -99.2823889,
  "angulo": 360,
  "norte": 278,
  "fecha": "2026-11-07 14:57",
  "descripcion": "",
  "caminos": [
   {
    "a": "p262"
   },
   {
    "a": "p052"
   }
  ]
 },
 {
  "id": "p054",
  "nombre": "CARRETERA_AUDITORIO_DOS",
  "foto": "panoramas/IMG_20261121_111749_00_merged.jpg",
  "lat": 19.5857222,
  "lng": -99.2844444,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-21 11:17",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p055",
  "nombre": "ESTACIONAMIENTO_PROFESORES",
  "foto": "panoramas/IMG_20261121_112023_00_merged.jpg",
  "lat": 19.5858333,
  "lng": -99.2843333,
  "angulo": 360,
  "norte": 246.9,
  "fecha": "2026-11-21 11:20",
  "descripcion": "",
  "caminos": [
   {
    "a": "p056",
    "yaw": 159.9
   },
   {
    "a": "p167"
   }
  ]
 },
 {
  "id": "p056",
  "nombre": "ESTACIONAMIENTO_PROFESORES_UNO",
  "foto": "panoramas/IMG_20261121_112201_00_merged.jpg",
  "lat": 19.5860278,
  "lng": -99.2841111,
  "angulo": 360,
  "norte": 334,
  "revisar": true,
  "fecha": "2026-11-21 11:22",
  "descripcion": "",
  "caminos": [
   {
    "a": "p057",
    "yaw": 57.7
   },
   {
    "a": "p055",
    "yaw": -133.8
   },
   {
    "a": "p058"
   }
  ]
 },
 {
  "id": "p057",
  "nombre": "ESTACIONAMIENTO_CAFETERÍA",
  "foto": "panoramas/IMG_20261121_112307_00_merged.jpg",
  "lat": 19.58625,
  "lng": -99.2838333,
  "angulo": 360,
  "norte": 104.5,
  "fecha": "2026-11-21 11:23",
  "descripcion": "",
  "caminos": [
   {
    "a": "p056"
   },
   {
    "a": "p059",
    "yaw": -49.8
   }
  ]
 },
 {
  "id": "p058",
  "nombre": "ESTACIONAMIENTO_CAFETERÍA_UNO",
  "foto": "panoramas/IMG_20261121_112404_00_merged.jpg",
  "lat": 19.5862778,
  "lng": -99.2838333,
  "angulo": 360,
  "norte": 178.4,
  "fecha": "2026-11-21 11:24",
  "descripcion": "",
  "caminos": [
   {
    "a": "p059"
   },
   {
    "a": "p056",
    "yaw": 56.7
   }
  ]
 },
 {
  "id": "p059",
  "nombre": "CRUCE_ESTACIONAMIENTOS",
  "foto": "panoramas/IMG_20261121_112522_00_merged.jpg",
  "lat": 19.5864444,
  "lng": -99.2836667,
  "angulo": 360,
  "norte": 287,
  "fecha": "2026-11-21 11:25",
  "descripcion": "",
  "caminos": [
   {
    "a": "p107",
    "yaw": 76.8
   },
   {
    "a": "p109",
    "yaw": 126.7
   },
   {
    "a": "p058",
    "yaw": -37.4
   },
   {
    "a": "p057"
   },
   {
    "a": "p060"
   },
   {
    "a": "p061"
   }
  ]
 },
 {
  "id": "p060",
  "nombre": "Punto 60",
  "foto": "panoramas/IMG_20261121_112659_00_merged.jpg",
  "lat": 19.5863942,
  "lng": -99.2834097,
  "angulo": 360,
  "norte": 278,
  "fecha": "2026-11-21 11:26",
  "descripcion": "",
  "caminos": [
   {
    "a": "p059"
   },
   {
    "a": "p263"
   }
  ]
 },
 {
  "id": "p061",
  "nombre": "Entrada estacionamiento de Alumnos",
  "foto": "panoramas/IMG_20261121_112814_00_merged.jpg",
  "lat": 19.5863322,
  "lng": -99.2834593,
  "angulo": 360,
  "norte": 290,
  "fecha": "2026-11-21 11:28",
  "descripcion": "",
  "caminos": [
   {
    "a": "p062"
   },
   {
    "a": "p059"
   }
  ]
 },
 {
  "id": "p062",
  "nombre": "Punto 62",
  "foto": "panoramas/IMG_20261121_112948_00_merged.jpg",
  "lat": 19.5863474,
  "lng": -99.2832729,
  "angulo": 360,
  "norte": 275.7,
  "fecha": "2026-11-21 11:29",
  "descripcion": "",
  "caminos": [
   {
    "a": "p065"
   },
   {
    "a": "p061"
   },
   {
    "a": "p263"
   }
  ]
 },
 {
  "id": "p063",
  "nombre": "Punto 63",
  "foto": "panoramas/IMG_20261121_113059_00_merged.jpg",
  "lat": 19.5861667,
  "lng": -99.2831111,
  "angulo": 360,
  "norte": 304.9,
  "fecha": "2026-11-21 11:30",
  "descripcion": "",
  "caminos": [
   {
    "a": "p064"
   },
   {
    "a": "p229"
   }
  ]
 },
 {
  "id": "p064",
  "nombre": "Punto 64",
  "foto": "panoramas/IMG_20261121_113155_00_merged.jpg",
  "lat": 19.5862211,
  "lng": -99.2831737,
  "angulo": 360,
  "norte": 30,
  "fecha": "2026-11-21 11:31",
  "descripcion": "",
  "caminos": [
   {
    "a": "p065"
   },
   {
    "a": "p063"
   }
  ]
 },
 {
  "id": "p065",
  "nombre": "Punto 65",
  "foto": "panoramas/IMG_20261121_113252_00_merged.jpg",
  "lat": 19.5862754,
  "lng": -99.28323,
  "angulo": 360,
  "norte": 250,
  "fecha": "2026-11-21 11:32",
  "descripcion": "",
  "caminos": [
   {
    "a": "p066"
   },
   {
    "a": "p064"
   },
   {
    "a": "p062"
   }
  ]
 },
 {
  "id": "p066",
  "nombre": "CAMINO AL ESTACIONAMIENTO UNO",
  "foto": "panoramas/IMG_20261121_113420_00_merged.jpg",
  "lat": 19.5861933,
  "lng": -99.2833561,
  "angulo": 360,
  "norte": 276.7,
  "fecha": "2026-11-21 11:34",
  "descripcion": "",
  "caminos": [
   {
    "a": "p099"
   },
   {
    "a": "p065"
   }
  ]
 },
 {
  "id": "p067",
  "nombre": "Punto 67",
  "foto": "panoramas/IMG_20261121_113731_00_merged.jpg",
  "lat": 19.5856111,
  "lng": -99.2828611,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 11:37",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p068",
  "nombre": "Cruce entre laboratorios ED_C",
  "foto": "panoramas/IMG_20261121_114037_00_merged.jpg",
  "lat": 19.5855833,
  "lng": -99.2828889,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 11:40",
  "descripcion": "",
  "caminos": [
   {
    "a": "p210",
    "yaw": 85.6
   },
   {
    "a": "p078",
    "yaw": -84.2
   },
   {
    "a": "p071",
    "yaw": 1.5
   },
   {
    "a": "p073",
    "yaw": 174.5
   }
  ]
 },
 {
  "id": "p069",
  "nombre": "Punto 69",
  "foto": "panoramas/IMG_20261121_114306_00_merged.jpg",
  "lat": 19.5855278,
  "lng": -99.2827778,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 11:43",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p070",
  "nombre": "Laboratorio de química",
  "foto": "panoramas/IMG_20261121_114506_00_merged.jpg",
  "lat": 19.5856389,
  "lng": -99.2828056,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 11:45",
  "descripcion": "",
  "caminos": [
   {
    "a": "p071",
    "yaw": -9.8
   }
  ]
 },
 {
  "id": "p071",
  "nombre": "Casilleros planta baja",
  "foto": "panoramas/IMG_20261121_114616_00_merged.jpg",
  "lat": 19.5855556,
  "lng": -99.2828333,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 11:46",
  "descripcion": "",
  "caminos": [
   {
    "a": "p068",
    "yaw": -97.2
   },
   {
    "a": "p070",
    "yaw": 113.8
   }
  ]
 },
 {
  "id": "p072",
  "nombre": "Laboratorio de mediciones",
  "foto": "panoramas/IMG_20261121_114826_00_merged.jpg",
  "lat": 19.5855556,
  "lng": -99.2828056,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 11:48",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p073",
  "nombre": "Exterior de laboratorios",
  "foto": "panoramas/IMG_20261121_115155_00_merged.jpg",
  "lat": 19.5856111,
  "lng": -99.2828611,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 11:51",
  "descripcion": "",
  "caminos": [
   {
    "a": "p068",
    "yaw": 22.8
   },
   {
    "a": "p074",
    "yaw": 98
   },
   {
    "a": "p076",
    "yaw": -162.9
   }
  ]
 },
 {
  "id": "p074",
  "nombre": "Laboratorio de Ciencias Físicas",
  "foto": "panoramas/IMG_20261121_115252_00_merged.jpg",
  "lat": 19.5855556,
  "lng": -99.2828611,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 11:52",
  "descripcion": "",
  "caminos": [
   {
    "a": "p073"
   }
  ]
 },
 {
  "id": "p075",
  "nombre": "Laboratorio de Ingeniería aplicada",
  "foto": "panoramas/IMG_20261121_115419_00_merged.jpg",
  "lat": 19.5856944,
  "lng": -99.283,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 11:54",
  "descripcion": "",
  "caminos": [
   {
    "a": "p076",
    "yaw": 155.8
   }
  ]
 },
 {
  "id": "p076",
  "nombre": "Laboratorios de ingeniería",
  "foto": "panoramas/IMG_20261121_115501_00_merged.jpg",
  "lat": 19.5857222,
  "lng": -99.2829167,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 11:55",
  "descripcion": "",
  "caminos": [
   {
    "a": "p073",
    "yaw": 171.9
   },
   {
    "a": "p075",
    "yaw": -131.3
   },
   {
    "a": "p077",
    "yaw": 64.3
   }
  ]
 },
 {
  "id": "p077",
  "nombre": "Laboratorio de automatización y control",
  "foto": "panoramas/IMG_20261121_115607_00_merged.jpg",
  "lat": 19.5857778,
  "lng": -99.2828889,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 11:56",
  "descripcion": "",
  "caminos": [
   {
    "a": "p076",
    "yaw": 65.6
   }
  ]
 },
 {
  "id": "p078",
  "nombre": "Escaleras",
  "foto": "panoramas/IMG_20261121_120119_00_merged.jpg",
  "lat": 19.5855833,
  "lng": -99.2827778,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 12:01",
  "descripcion": "",
  "caminos": [
   {
    "a": "p068",
    "yaw": 119.7
   },
   {
    "a": "p079",
    "yaw": 173.8
   }
  ]
 },
 {
  "id": "p079",
  "nombre": "Talleres culturales",
  "foto": "panoramas/IMG_20261121_120210_00_merged.jpg",
  "lat": 19.5855278,
  "lng": -99.2828333,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 12:02",
  "descripcion": "",
  "caminos": [
   {
    "a": "p078",
    "yaw": 166.8
   },
   {
    "a": "p080"
   }
  ]
 },
 {
  "id": "p080",
  "nombre": "Taller Difusión Cultural",
  "foto": "panoramas/IMG_20261121_120259_00_merged.jpg",
  "lat": 19.5855278,
  "lng": -99.2827778,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 12:02",
  "descripcion": "",
  "caminos": [
   {
    "a": "p079",
    "yaw": 130.7
   },
   {
    "a": "p081",
    "yaw": -98.2
   }
  ]
 },
 {
  "id": "p081",
  "nombre": "Salón planta alta",
  "foto": "panoramas/IMG_20261121_120407_00_merged.jpg",
  "lat": 19.5855278,
  "lng": -99.2828056,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 12:04",
  "descripcion": "",
  "caminos": [
   {
    "a": "p080",
    "yaw": 142.7
   }
  ]
 },
 {
  "id": "p082",
  "nombre": "Entrada edificio D",
  "foto": "panoramas/IMG_20261121_120712_00_merged.jpg",
  "lat": 19.5851862,
  "lng": -99.2829323,
  "angulo": 360,
  "norte": 72,
  "interior": true,
  "fecha": "2026-11-21 12:07",
  "descripcion": "",
  "caminos": [
   {
    "a": "p036",
    "yaw": -113.3
   },
   {
    "a": "p083",
    "yaw": 70
   }
  ]
 },
 {
  "id": "p083",
  "nombre": "1er piso Edificio D",
  "foto": "panoramas/IMG_20261121_120805_00_merged.jpg",
  "lat": 19.5851281,
  "lng": -99.2828894,
  "angulo": 360,
  "norte": 81,
  "interior": true,
  "fecha": "2026-11-21 12:08",
  "descripcion": "",
  "caminos": [
   {
    "a": "p082",
    "yaw": -119.4
   },
   {
    "a": "p085",
    "yaw": -26.6
   },
   {
    "a": "p087",
    "yaw": 151.1
   },
   {
    "a": "p088",
    "yaw": 63.4
   }
  ]
 },
 {
  "id": "p084",
  "nombre": "Punto 84",
  "foto": "panoramas/IMG_20261121_121026_00_merged.jpg",
  "lat": 19.5851944,
  "lng": -99.2827778,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 12:10",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p085",
  "nombre": "DAL, Laboratorios Digitales de Idiomas",
  "foto": "panoramas/IMG_20261121_121123_00_merged.jpg",
  "lat": 19.5851572,
  "lng": -99.2828397,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 12:11",
  "descripcion": "",
  "caminos": [
   {
    "a": "p083",
    "yaw": -88.6
   },
   {
    "a": "p086",
    "yaw": -36.7
   }
  ]
 },
 {
  "id": "p086",
  "nombre": "Laboratorio Digital de Idiomas Sala B",
  "foto": "panoramas/IMG_20261121_121158_00_merged.jpg",
  "lat": 19.5851875,
  "lng": -99.2828585,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 12:11",
  "descripcion": "",
  "caminos": [
   {
    "a": "p085",
    "yaw": -152.4
   }
  ]
 },
 {
  "id": "p087",
  "nombre": "Baños ED_D",
  "foto": "panoramas/IMG_20261121_121329_00_merged.jpg",
  "lat": 19.5850991,
  "lng": -99.2829283,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 12:13",
  "descripcion": "",
  "caminos": [
   {
    "a": "p083",
    "yaw": -132.5
   }
  ]
 },
 {
  "id": "p088",
  "nombre": "Escaleras hacia segundo piso",
  "foto": "panoramas/IMG_20261121_121445_00_merged.jpg",
  "lat": 19.5851041,
  "lng": -99.2828719,
  "angulo": 360,
  "norte": 263,
  "interior": true,
  "fecha": "2026-11-21 12:14",
  "descripcion": "",
  "caminos": [
   {
    "a": "p083",
    "yaw": 34.6
   },
   {
    "a": "p089",
    "yaw": 95.4
   }
  ]
 },
 {
  "id": "p089",
  "nombre": "2do piso Edificio D",
  "foto": "panoramas/IMG_20261121_140611_00_merged.jpg",
  "lat": 19.5851496,
  "lng": -99.2828867,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 14:06",
  "descripcion": "",
  "caminos": [
   {
    "a": "p088",
    "yaw": -128.8
   },
   {
    "a": "p090",
    "yaw": 146.3
   },
   {
    "a": "p092",
    "yaw": -27.2
   }
  ]
 },
 {
  "id": "p090",
  "nombre": "Salones del D-205 al D-210",
  "foto": "panoramas/IMG_20261121_140655_00_merged.jpg",
  "lat": 19.5851944,
  "lng": -99.2827778,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 14:06",
  "descripcion": "",
  "caminos": [
   {
    "a": "p089",
    "yaw": 81.9
   },
   {
    "a": "p091",
    "yaw": -98.1
   }
  ]
 },
 {
  "id": "p091",
  "nombre": "Salón D-207",
  "foto": "panoramas/IMG_20261121_140727_00_merged.jpg",
  "lat": 19.585209,
  "lng": -99.2828344,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 14:07",
  "descripcion": "",
  "caminos": [
   {
    "a": "p090"
   }
  ]
 },
 {
  "id": "p092",
  "nombre": "Salones D-201 al D-204",
  "foto": "panoramas/IMG_20261121_140825_00_merged.jpg",
  "lat": 19.5850556,
  "lng": -99.283,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 14:08",
  "descripcion": "",
  "caminos": [
   {
    "a": "p093",
    "yaw": -140.5
   },
   {
    "a": "p089",
    "yaw": -78.2
   }
  ]
 },
 {
  "id": "p093",
  "nombre": "Salón D-201",
  "foto": "panoramas/IMG_20261121_140909_00_merged.jpg",
  "lat": 19.5850833,
  "lng": -99.2829444,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-21 14:09",
  "descripcion": "",
  "caminos": [
   {
    "a": "p092"
   }
  ]
 },
 {
  "id": "p094",
  "nombre": "ENTRADA CASCO",
  "foto": "panoramas/IMG_20261121_141235_00_merged.jpg",
  "lat": 19.58575,
  "lng": -99.2836944,
  "angulo": 360,
  "norte": 109.9,
  "revisar": true,
  "fecha": "2026-11-21 14:12",
  "descripcion": "",
  "caminos": [
   {
    "a": "p096",
    "yaw": -132.2
   },
   {
    "a": "p097",
    "yaw": -75.7
   },
   {
    "a": "p104"
   },
   {
    "a": "p095",
    "yaw": -104.4
   },
   {
    "a": "p233"
   }
  ]
 },
 {
  "id": "p095",
  "nombre": "CAFETERÍA CENTRO",
  "foto": "panoramas/IMG_20261121_141340_00_merged.jpg",
  "lat": 19.5858611,
  "lng": -99.2837222,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-21 14:13",
  "descripcion": "",
  "caminos": [
   {
    "a": "p094",
    "yaw": -116.8
   },
   {
    "a": "p104",
    "yaw": 100.3
   },
   {
    "a": "p105",
    "yaw": 34.1
   }
  ]
 },
 {
  "id": "p096",
  "nombre": "ESCALERAS CASCO",
  "foto": "panoramas/IMG_20261121_141434_00_merged.jpg",
  "lat": 19.5856944,
  "lng": -99.2839167,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-21 14:14",
  "descripcion": "",
  "caminos": [
   {
    "a": "p261",
    "yaw": -67.7
   },
   {
    "a": "p094",
    "yaw": 158.3
   },
   {
    "a": "p102",
    "yaw": 54.3
   }
  ]
 },
 {
  "id": "p097",
  "nombre": "RAMPA DE CAFETERÍA",
  "foto": "panoramas/IMG_20261121_141532_00_merged.jpg",
  "lat": 19.5858889,
  "lng": -99.2836667,
  "angulo": 360,
  "norte": 300.3,
  "fecha": "2026-11-21 14:15",
  "descripcion": "",
  "caminos": [
   {
    "a": "p094",
    "yaw": -84.3
   },
   {
    "a": "p099",
    "yaw": 60.8
   },
   {
    "a": "p100",
    "yaw": 45.8
   }
  ]
 },
 {
  "id": "p098",
  "nombre": "Punto 98",
  "foto": "panoramas/IMG_20261121_141620_00_merged.jpg",
  "lat": 19.5858889,
  "lng": -99.2836944,
  "angulo": 360,
  "norte": 208.9,
  "revisar": true,
  "fecha": "2026-11-21 14:16",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p099",
  "nombre": "CAMINO AL ESTACIONAMIENTO",
  "foto": "panoramas/IMG_20261121_141714_00_merged.jpg",
  "lat": 19.5859444,
  "lng": -99.2836389,
  "angulo": 360,
  "norte": 281,
  "revisar": true,
  "fecha": "2026-11-21 14:17",
  "descripcion": "",
  "caminos": [
   {
    "a": "p097",
    "yaw": -67.5
   },
   {
    "a": "p066"
   },
   {
    "a": "p100",
    "yaw": -48
   }
  ]
 },
 {
  "id": "p100",
  "nombre": "RAMPA CAFETERÍA DOS",
  "foto": "panoramas/IMG_20261121_141837_00_merged.jpg",
  "lat": 19.5860833,
  "lng": -99.2838333,
  "angulo": 360,
  "norte": 205.3,
  "revisar": true,
  "fecha": "2026-11-21 14:18",
  "descripcion": "",
  "caminos": [
   {
    "a": "p097",
    "yaw": 17.7
   },
   {
    "a": "p099"
   },
   {
    "a": "p101",
    "yaw": 175.2
   }
  ]
 },
 {
  "id": "p101",
  "nombre": "RAMPA CAFETERÍA",
  "foto": "panoramas/IMG_20261121_141936_00_merged.jpg",
  "lat": 19.5860556,
  "lng": -99.2838056,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-21 14:19",
  "descripcion": "",
  "caminos": [
   {
    "a": "p103",
    "yaw": 38.6
   },
   {
    "a": "p100",
    "yaw": -24.8
   },
   {
    "a": "p102",
    "yaw": 96.3
   },
   {
    "a": "p105",
    "yaw": 55
   },
   {
    "a": "p104",
    "yaw": 21.8
   }
  ]
 },
 {
  "id": "p102",
  "nombre": "LATERAL DE CAFETERÍA",
  "foto": "panoramas/IMG_20261121_142034_00_merged.jpg",
  "lat": 19.5859444,
  "lng": -99.2840278,
  "angulo": 360,
  "norte": 105.8,
  "fecha": "2026-11-21 14:20",
  "descripcion": "",
  "caminos": [
   {
    "a": "p096",
    "yaw": 69.7
   },
   {
    "a": "p101",
    "yaw": -56.8
   }
  ]
 },
 {
  "id": "p103",
  "nombre": "ZONA ALTA CAFETERÍA",
  "foto": "panoramas/IMG_20261121_142210_00_merged.jpg",
  "lat": 19.5859167,
  "lng": -99.2837778,
  "angulo": 360,
  "norte": 185.5,
  "revisar": true,
  "fecha": "2026-11-21 14:22",
  "descripcion": "",
  "caminos": [
   {
    "a": "p101",
    "yaw": 31.5
   }
  ]
 },
 {
  "id": "p104",
  "nombre": "CAFETERÍA ZONA DERECHA",
  "foto": "panoramas/IMG_20261121_142452_00_merged.jpg",
  "lat": 19.5858056,
  "lng": -99.2837778,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-21 14:24",
  "descripcion": "",
  "caminos": [
   {
    "a": "p094",
    "yaw": 87
   },
   {
    "a": "p095",
    "yaw": 95.3
   },
   {
    "a": "p101",
    "yaw": -113.7
   }
  ]
 },
 {
  "id": "p105",
  "nombre": "CAFETERÍA ZONA IZQUIERDA",
  "foto": "panoramas/IMG_20261121_142555_00_merged.jpg",
  "lat": 19.5858611,
  "lng": -99.2837778,
  "angulo": 360,
  "norte": 172.3,
  "revisar": true,
  "fecha": "2026-11-21 14:25",
  "descripcion": "",
  "caminos": [
   {
    "a": "p095",
    "yaw": 104.9
   },
   {
    "a": "p101",
    "yaw": -39.5
   }
  ]
 },
 {
  "id": "p106",
  "nombre": "Punto 106",
  "foto": "panoramas/IMG_20261121_142929_00_merged.jpg",
  "lat": 19.5866944,
  "lng": -99.2833333,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-21 14:29",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p107",
  "nombre": "CARRETERA_DOS",
  "foto": "panoramas/IMG_20261121_143109_00_merged.jpg",
  "lat": 19.5866944,
  "lng": -99.2833333,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-21 14:31",
  "descripcion": "",
  "caminos": [
   {
    "a": "p111",
    "yaw": 93.5
   },
   {
    "a": "p059"
   }
  ]
 },
 {
  "id": "p108",
  "nombre": "Punto 108",
  "foto": "panoramas/IMG_20261121_143251_00_merged.jpg",
  "lat": 19.5870556,
  "lng": -99.2827778,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-21 14:32",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p109",
  "nombre": "CARRETERA_SALIDA_DOS",
  "foto": "panoramas/IMG_20261121_143349_00_merged.jpg",
  "lat": 19.5870556,
  "lng": -99.2827778,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-21 14:33",
  "descripcion": "",
  "caminos": [
   {
    "a": "p110",
    "yaw": -85.7
   },
   {
    "a": "p059"
   }
  ]
 },
 {
  "id": "p110",
  "nombre": "CARRETERA_SALIDA",
  "foto": "panoramas/IMG_20261121_143611_00_merged.jpg",
  "lat": 19.5875,
  "lng": -99.2821667,
  "angulo": 360,
  "norte": 197.2,
  "revisar": true,
  "fecha": "2026-11-21 14:36",
  "descripcion": "",
  "caminos": [
   {
    "a": "p112",
    "yaw": 106.9
   },
   {
    "a": "p109"
   }
  ]
 },
 {
  "id": "p111",
  "nombre": "CARRETERA_UNO",
  "foto": "panoramas/IMG_20261121_143704_00_merged.jpg",
  "lat": 19.5876389,
  "lng": -99.2820556,
  "angulo": 360,
  "norte": 160.1,
  "revisar": true,
  "fecha": "2026-11-21 14:37",
  "descripcion": "",
  "caminos": [
   {
    "a": "p113"
   },
   {
    "a": "p107",
    "yaw": -3.6
   }
  ]
 },
 {
  "id": "p112",
  "nombre": "SALIDA_INSTITUCIONAL",
  "foto": "panoramas/IMG_20261121_143816_00_merged.jpg",
  "lat": 19.588,
  "lng": -99.282,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-21 14:38",
  "descripcion": "",
  "caminos": [
   {
    "a": "p110",
    "yaw": -126.3
   }
  ]
 },
 {
  "id": "p113",
  "nombre": "ENTRADA INSTITUCIONAL",
  "foto": "panoramas/IMG_20261121_144006_00_merged.jpg",
  "lat": 19.5880278,
  "lng": -99.2820278,
  "angulo": 360,
  "norte": 186.1,
  "revisar": true,
  "fecha": "2026-11-21 14:40",
  "descripcion": "",
  "caminos": [
   {
    "a": "p111",
    "yaw": -72.7
   }
  ]
 },
 {
  "id": "p114",
  "nombre": "Punto 114",
  "foto": "panoramas/IMG_20261120_073214_00_merged.jpg",
  "lat": 19.5849722,
  "lng": -99.2844167,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 07:32",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p115",
  "nombre": "Punto 115",
  "foto": "panoramas/IMG_20261120_073318_00_merged.jpg",
  "lat": 19.5849444,
  "lng": -99.2844444,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 07:33",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p116",
  "nombre": "Punto 116",
  "foto": "panoramas/IMG_20261120_073759_00_merged.jpg",
  "lat": 19.5850278,
  "lng": -99.2843333,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 07:37",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p117",
  "nombre": "Punto 117",
  "foto": "panoramas/IMG_20261120_073848_00_merged.jpg",
  "lat": 19.585,
  "lng": -99.2843056,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 07:38",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p118",
  "nombre": "Punto 118",
  "foto": "panoramas/IMG_20261120_073941_00_merged.jpg",
  "lat": 19.5849722,
  "lng": -99.2843333,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 07:39",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p119",
  "nombre": "Punto 119",
  "foto": "panoramas/IMG_20261120_074039_00_merged.jpg",
  "lat": 19.5849167,
  "lng": -99.2843611,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 07:40",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p120",
  "nombre": "Punto 120",
  "foto": "panoramas/IMG_20261120_074128_00_merged.jpg",
  "lat": 19.5847778,
  "lng": -99.2844167,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 07:41",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p121",
  "nombre": "Punto 121",
  "foto": "panoramas/IMG_20261120_074251_00_merged.jpg",
  "lat": 19.5848056,
  "lng": -99.2844167,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 07:42",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p122",
  "nombre": "Punto 122",
  "foto": "panoramas/IMG_20261120_074345_00_merged.jpg",
  "lat": 19.5849444,
  "lng": -99.2845833,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 07:43",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p123",
  "nombre": "Punto 123",
  "foto": "panoramas/IMG_20261120_074508_00_merged.jpg",
  "lat": 19.5849167,
  "lng": -99.2846111,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 07:45",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p124",
  "nombre": "Punto 124",
  "foto": "panoramas/IMG_20261120_074707_00_merged.jpg",
  "lat": 19.5848333,
  "lng": -99.2844444,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 07:47",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p125",
  "nombre": "Punto 125",
  "foto": "panoramas/IMG_20261120_074819_00_merged.jpg",
  "lat": 19.5848333,
  "lng": -99.2846944,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 07:48",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p126",
  "nombre": "Punto 126",
  "foto": "panoramas/IMG_20261120_074938_00_merged.jpg",
  "lat": 19.5848056,
  "lng": -99.2846944,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 07:49",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p127",
  "nombre": "Punto 127",
  "foto": "panoramas/IMG_20261120_075026_00_merged.jpg",
  "lat": 19.58475,
  "lng": -99.2846944,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 07:50",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p128",
  "nombre": "Punto 128",
  "foto": "panoramas/IMG_20261120_075056_00_merged.jpg",
  "lat": 19.5847222,
  "lng": -99.2846944,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 07:50",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p129",
  "nombre": "Punto 129",
  "foto": "panoramas/IMG_20261120_075150_00_merged.jpg",
  "lat": 19.5847778,
  "lng": -99.2847222,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 07:51",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p130",
  "nombre": "Punto 130",
  "foto": "panoramas/IMG_20261120_075421_00_merged.jpg",
  "lat": 19.5848333,
  "lng": -99.2845,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 07:54",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p131",
  "nombre": "Punto 131",
  "foto": "panoramas/IMG_20261120_075530_00_merged.jpg",
  "lat": 19.5848889,
  "lng": -99.2845833,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 07:55",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p132",
  "nombre": "Punto 132",
  "foto": "panoramas/IMG_20261120_080020_00_merged.jpg",
  "lat": 19.585,
  "lng": -99.2843611,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 08:00",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p133",
  "nombre": "Punto 133",
  "foto": "panoramas/IMG_20261120_080148_00_merged.jpg",
  "lat": 19.585,
  "lng": -99.2844167,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 08:01",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p134",
  "nombre": "Punto 134",
  "foto": "panoramas/IMG_20261120_080247_00_merged.jpg",
  "lat": 19.5850556,
  "lng": -99.2843889,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 08:02",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p135",
  "nombre": "Punto 135",
  "foto": "panoramas/IMG_20261120_080342_00_merged.jpg",
  "lat": 19.5850278,
  "lng": -99.2845,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 08:03",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p136",
  "nombre": "Punto 136",
  "foto": "panoramas/IMG_20261120_080457_00_merged.jpg",
  "lat": 19.5850833,
  "lng": -99.2844167,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 08:04",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p137",
  "nombre": "Punto 137",
  "foto": "panoramas/IMG_20261120_080611_00_merged.jpg",
  "lat": 19.5850556,
  "lng": -99.2844444,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 08:06",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p138",
  "nombre": "Punto 138",
  "foto": "panoramas/IMG_20261120_080721_00_merged.jpg",
  "lat": 19.585,
  "lng": -99.2845556,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 08:07",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p139",
  "nombre": "Punto 139",
  "foto": "panoramas/IMG_20261120_080803_00_merged.jpg",
  "lat": 19.5850278,
  "lng": -99.2846111,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 08:08",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p140",
  "nombre": "Punto 140",
  "foto": "panoramas/IMG_20261120_080846_00_merged.jpg",
  "lat": 19.5850278,
  "lng": -99.2846389,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 08:08",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p141",
  "nombre": "Punto 141",
  "foto": "panoramas/IMG_20261120_081004_00_merged.jpg",
  "lat": 19.5849444,
  "lng": -99.2845833,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 08:10",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p142",
  "nombre": "Punto 142",
  "foto": "panoramas/IMG_20261120_081155_00_merged.jpg",
  "lat": 19.5847778,
  "lng": -99.2844444,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 08:11",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p143",
  "nombre": "Punto 143",
  "foto": "panoramas/IMG_20261120_081334_00_merged.jpg",
  "lat": 19.5848056,
  "lng": -99.2843889,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 08:13",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p144",
  "nombre": "Punto 144",
  "foto": "panoramas/IMG_20261120_081423_00_merged.jpg",
  "lat": 19.5848889,
  "lng": -99.2843889,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 08:14",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p145",
  "nombre": "Punto 145",
  "foto": "panoramas/IMG_20261120_081527_00_merged.jpg",
  "lat": 19.5848333,
  "lng": -99.2843889,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 08:15",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p146",
  "nombre": "Entrada Auditorio",
  "foto": "panoramas/IMG_20261120_081852_00_merged.jpg",
  "lat": 19.5849444,
  "lng": -99.2843056,
  "angulo": 360,
  "norte": 165.5,
  "fecha": "2026-11-20 08:18",
  "descripcion": "",
  "caminos": [
   {
    "a": "p023"
   }
  ]
 },
 {
  "id": "p147",
  "nombre": "PUERTAS DE BIBLIOTECA",
  "foto": "panoramas/IMG_20261120_082054_00_merged.jpg",
  "lat": 19.5843056,
  "lng": -99.2845833,
  "angulo": 360,
  "norte": 276.8,
  "revisar": true,
  "fecha": "2026-11-20 08:20",
  "descripcion": "",
  "caminos": [
   {
    "a": "p148",
    "yaw": -125.7
   },
   {
    "a": "p018"
   }
  ]
 },
 {
  "id": "p148",
  "nombre": "BIBLIOTECA ESCALERAS",
  "foto": "panoramas/IMG_20261120_082145_00_merged.jpg",
  "lat": 19.58425,
  "lng": -99.2846389,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 08:21",
  "descripcion": "",
  "caminos": [
   {
    "a": "p147",
    "yaw": -102.8
   },
   {
    "a": "p149",
    "yaw": 147.8
   },
   {
    "a": "p185",
    "yaw": 66.9
   }
  ]
 },
 {
  "id": "p149",
  "nombre": "PL_ALTA_BIBLIO",
  "foto": "panoramas/IMG_20261120_082253_00_merged.jpg",
  "lat": 19.5841667,
  "lng": -99.2846667,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 08:22",
  "descripcion": "",
  "caminos": [
   {
    "a": "p154",
    "yaw": 132.8
   },
   {
    "a": "p148",
    "yaw": -83.3
   },
   {
    "a": "p151",
    "yaw": 70.6
   },
   {
    "a": "p183",
    "yaw": 107.3
   }
  ]
 },
 {
  "id": "p150",
  "nombre": "Punto 150",
  "foto": "panoramas/IMG_20261120_082351_00_merged.jpg",
  "lat": 19.5841944,
  "lng": -99.2846111,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 08:23",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p151",
  "nombre": "ZONA_ESTUDIO_BIBLIOTECA",
  "foto": "panoramas/IMG_20261120_082637_00_merged.jpg",
  "lat": 19.584,
  "lng": -99.2845278,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 08:26",
  "descripcion": "",
  "caminos": [
   {
    "a": "p152",
    "yaw": -151.8
   },
   {
    "a": "p149",
    "yaw": 3.7
   }
  ]
 },
 {
  "id": "p152",
  "nombre": "COORDINADORA_ADMINISTRACIÓN",
  "foto": "panoramas/IMG_20261120_082728_00_merged.jpg",
  "lat": 19.5840278,
  "lng": -99.2845278,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 08:27",
  "descripcion": "",
  "caminos": [
   {
    "a": "p151",
    "yaw": -16.8
   }
  ]
 },
 {
  "id": "p153",
  "nombre": "Punto 153",
  "foto": "panoramas/IMG_20261120_083133_00_merged.jpg",
  "lat": 19.5841944,
  "lng": -99.2847222,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 08:31",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p154",
  "nombre": "SALA DE LACTANCIA",
  "foto": "panoramas/IMG_20261120_083223_00_merged.jpg",
  "lat": 19.5841944,
  "lng": -99.2846389,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 08:32",
  "descripcion": "",
  "caminos": [
   {
    "a": "p149",
    "yaw": -179.1
   },
   {
    "a": "p155",
    "yaw": -10.2
   }
  ]
 },
 {
  "id": "p155",
  "nombre": "CENTRO EVALUADOR",
  "foto": "panoramas/IMG_20261120_083310_00_merged.jpg",
  "lat": 19.5841389,
  "lng": -99.2847222,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 08:33",
  "descripcion": "",
  "caminos": [
   {
    "a": "p154",
    "yaw": -30.4
   }
  ]
 },
 {
  "id": "p156",
  "nombre": "CAMINO_COORDINACIÓN_DEPORTES",
  "foto": "panoramas/IMG_20261120_083515_00_merged.jpg",
  "lat": 19.5842778,
  "lng": -99.2844444,
  "angulo": 360,
  "norte": 129.7,
  "fecha": "2026-11-20 08:35",
  "descripcion": "",
  "caminos": [
   {
    "a": "p017",
    "yaw": -175.4
   },
   {
    "a": "p016"
   },
   {
    "a": "p187",
    "yaw": 63.3
   }
  ]
 },
 {
  "id": "p157",
  "nombre": "LATERAL_BÁSQUET_UNO",
  "foto": "panoramas/IMG_20261120_083739_00_merged.jpg",
  "lat": 19.5839722,
  "lng": -99.2843333,
  "angulo": 360,
  "norte": 192.6,
  "fecha": "2026-11-20 08:37",
  "descripcion": "",
  "caminos": [
   {
    "a": "p187",
    "yaw": 67.8
   },
   {
    "a": "p015",
    "yaw": -135.6
   },
   {
    "a": "p158"
   }
  ]
 },
 {
  "id": "p158",
  "nombre": "TRAS_CANCHAS",
  "foto": "panoramas/IMG_20261120_083906_00_merged.jpg",
  "lat": 19.5837222,
  "lng": -99.2844722,
  "angulo": 360,
  "norte": 173.8,
  "revisar": true,
  "fecha": "2026-11-20 08:39",
  "descripcion": "",
  "caminos": [
   {
    "a": "p159",
    "yaw": 5.2
   },
   {
    "a": "p157",
    "yaw": -166.7
   }
  ]
 },
 {
  "id": "p159",
  "nombre": "VOLLEYBALL ARENA",
  "foto": "panoramas/IMG_20261120_084034_00_merged.jpg",
  "lat": 19.5835556,
  "lng": -99.2843056,
  "angulo": 360,
  "norte": 333,
  "fecha": "2026-11-20 08:40",
  "descripcion": "",
  "caminos": [
   {
    "a": "p160",
    "yaw": -167.6
   },
   {
    "a": "p158"
   }
  ]
 },
 {
  "id": "p160",
  "nombre": "ZONA_TRASERA_CANCHAS",
  "foto": "panoramas/IMG_20261120_084220_00_merged.jpg",
  "lat": 19.5833056,
  "lng": -99.2843056,
  "angulo": 360,
  "norte": 149.6,
  "fecha": "2026-11-20 08:42",
  "descripcion": "",
  "caminos": [
   {
    "a": "p159",
    "yaw": -174.8
   }
  ]
 },
 {
  "id": "p161",
  "nombre": "CARRETERA_VESTIDORES",
  "foto": "panoramas/IMG_20261120_084440_00_merged.jpg",
  "lat": 19.5831389,
  "lng": -99.2837778,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:44",
  "descripcion": "",
  "caminos": [
   {
    "a": "p006",
    "yaw": 138.1
   },
   {
    "a": "p162",
    "yaw": -41.9
   }
  ]
 },
 {
  "id": "p162",
  "nombre": "CARRETERA_CANCHAS",
  "foto": "panoramas/IMG_20261120_084648_00_merged.jpg",
  "lat": 19.5833056,
  "lng": -99.2844167,
  "angulo": 360,
  "norte": 264.9,
  "revisar": true,
  "fecha": "2026-11-20 08:46",
  "descripcion": "",
  "caminos": [
   {
    "a": "p161",
    "yaw": -143.7
   },
   {
    "a": "p163",
    "yaw": 38.8
   }
  ]
 },
 {
  "id": "p163",
  "nombre": "CARRETERA_BIBLIOTECA_TRES",
  "foto": "panoramas/IMG_20261120_084901_00_merged.jpg",
  "lat": 19.5836111,
  "lng": -99.2846667,
  "angulo": 360,
  "norte": 63.3,
  "fecha": "2026-11-20 08:49",
  "descripcion": "",
  "caminos": [
   {
    "a": "p162",
    "yaw": 80.2
   },
   {
    "a": "p164",
    "yaw": -92.5
   }
  ]
 },
 {
  "id": "p164",
  "nombre": "CARRETERA_BIBLIOTECA_DOS",
  "foto": "panoramas/IMG_20261120_085114_00_merged.jpg",
  "lat": 19.5840833,
  "lng": -99.2848333,
  "angulo": 360,
  "norte": 141.4,
  "fecha": "2026-11-20 08:51",
  "descripcion": "",
  "caminos": [
   {
    "a": "p163",
    "yaw": 28.1
   },
   {
    "a": "p165",
    "yaw": -148.7
   }
  ]
 },
 {
  "id": "p165",
  "nombre": "CARRETERA_BIBLIOTECA_UNO",
  "foto": "panoramas/IMG_20261120_085312_00_merged.jpg",
  "lat": 19.5847222,
  "lng": -99.2849444,
  "angulo": 360,
  "norte": 0.7,
  "fecha": "2026-11-20 08:53",
  "descripcion": "",
  "caminos": [
   {
    "a": "p164",
    "yaw": -178.7
   },
   {
    "a": "p166",
    "yaw": 4
   },
   {
    "a": "p191"
   }
  ]
 },
 {
  "id": "p166",
  "nombre": "CARRETERA_AUDITORIO",
  "foto": "panoramas/IMG_20261120_085513_00_merged.jpg",
  "lat": 19.5851667,
  "lng": -99.2848611,
  "angulo": 360,
  "norte": 23.3,
  "fecha": "2026-11-20 08:55",
  "descripcion": "",
  "caminos": [
   {
    "a": "p165"
   },
   {
    "a": "p167",
    "yaw": -11.9
   }
  ]
 },
 {
  "id": "p167",
  "nombre": "CARRETERA_AUDITORIO_UNO",
  "foto": "panoramas/IMG_20261120_085634_00_merged.jpg",
  "lat": 19.5855833,
  "lng": -99.28475,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:56",
  "descripcion": "",
  "caminos": [
   {
    "a": "p166",
    "yaw": -124.3
   },
   {
    "a": "p055",
    "yaw": 48.4
   }
  ]
 },
 {
  "id": "p168",
  "nombre": "Salón ED-F",
  "foto": "panoramas/IMG_20261120_110853_00_merged.jpg",
  "lat": 19.5850278,
  "lng": -99.2824167,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 11:08",
  "descripcion": "",
  "caminos": [
   {
    "a": "p169",
    "yaw": 173.1
   }
  ]
 },
 {
  "id": "p169",
  "nombre": "Planta alta ED-F",
  "foto": "panoramas/IMG_20261120_110949_00_merged.jpg",
  "lat": 19.585,
  "lng": -99.2823611,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 11:09",
  "descripcion": "",
  "caminos": [
   {
    "a": "p170",
    "yaw": 134.9
   },
   {
    "a": "p168",
    "yaw": -45.5
   },
   {
    "a": "p171",
    "yaw": 81.9
   }
  ]
 },
 {
  "id": "p170",
  "nombre": "Laboratorio de IA",
  "foto": "panoramas/IMG_20261120_111054_00_merged.jpg",
  "lat": 19.5850833,
  "lng": -99.2824167,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 11:10",
  "descripcion": "",
  "caminos": [
   {
    "a": "p171",
    "yaw": 45.5
   },
   {
    "a": "p169",
    "yaw": -13.5
   }
  ]
 },
 {
  "id": "p171",
  "nombre": "Escaleras",
  "foto": "panoramas/IMG_20261120_111214_00_merged.jpg",
  "lat": 19.5849722,
  "lng": -99.2823333,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 11:12",
  "descripcion": "",
  "caminos": [
   {
    "a": "p046",
    "yaw": 54.9
   },
   {
    "a": "p170"
   },
   {
    "a": "p169"
   }
  ]
 },
 {
  "id": "p172",
  "nombre": "Entrada Edificio E",
  "foto": "panoramas/IMG_20261120_111554_00_merged.jpg",
  "lat": 19.5850826,
  "lng": -99.2833588,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 11:15",
  "descripcion": "",
  "caminos": [
   {
    "a": "p034",
    "yaw": -177.6
   },
   {
    "a": "p174",
    "yaw": -0.7
   },
   {
    "a": "p202",
    "yaw": 28.2
   },
   {
    "a": "p203",
    "yaw": -109.3
   }
  ]
 },
 {
  "id": "p173",
  "nombre": "Punto 173",
  "foto": "panoramas/IMG_20261120_111728_00_merged.jpg",
  "lat": 19.5849722,
  "lng": -99.2832778,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 11:17",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p174",
  "nombre": "Escaleras",
  "foto": "panoramas/IMG_20261120_111929_00_merged.jpg",
  "lat": 19.5850278,
  "lng": -99.2833333,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 11:19",
  "descripcion": "",
  "caminos": [
   {
    "a": "p172",
    "yaw": 84.7
   },
   {
    "a": "p182",
    "yaw": 139.7
   },
   {
    "a": "p176",
    "yaw": 159.5
   }
  ]
 },
 {
  "id": "p175",
  "nombre": "Punto 175",
  "foto": "panoramas/IMG_20261120_112030_00_merged.jpg",
  "lat": 19.5849722,
  "lng": -99.2832778,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 11:20",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p176",
  "nombre": "Aula 1",
  "foto": "panoramas/IMG_20261120_112118_00_merged.jpg",
  "lat": 19.5849167,
  "lng": -99.2833056,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 11:21",
  "descripcion": "",
  "caminos": [
   {
    "a": "p182",
    "yaw": 147.1
   },
   {
    "a": "p174",
    "yaw": 94.6
   },
   {
    "a": "p177",
    "yaw": 52.4
   },
   {
    "a": "p180",
    "yaw": -38.5
   }
  ]
 },
 {
  "id": "p177",
  "nombre": "Salón planta alta",
  "foto": "panoramas/IMG_20261120_112159_00_merged.jpg",
  "lat": 19.5849297,
  "lng": -99.2833413,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 11:21",
  "descripcion": "",
  "caminos": [
   {
    "a": "p176"
   }
  ]
 },
 {
  "id": "p178",
  "nombre": "Punto 178",
  "foto": "panoramas/IMG_20261120_112259_00_merged.jpg",
  "lat": 19.5849722,
  "lng": -99.2832778,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 11:22",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p179",
  "nombre": "Salón planta baja",
  "foto": "panoramas/IMG_20261120_115357_00_merged.jpg",
  "lat": 19.5848611,
  "lng": -99.2831667,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 11:53",
  "descripcion": "",
  "caminos": [
   {
    "a": "p202",
    "yaw": 14.1
   }
  ]
 },
 {
  "id": "p180",
  "nombre": "Oficina de Heriberto",
  "foto": "panoramas/IMG_20261120_115517_00_merged.jpg",
  "lat": 19.5848729,
  "lng": -99.2832997,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 11:55",
  "descripcion": "",
  "caminos": [
   {
    "a": "p176",
    "yaw": 156.3
   }
  ]
 },
 {
  "id": "p181",
  "nombre": "Sait Heriberto",
  "foto": "panoramas/IMG_20261120_115619_00_merged.jpg",
  "lat": 19.5850283,
  "lng": -99.2833668,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 11:56",
  "descripcion": "",
  "caminos": [
   {
    "a": "p182"
   }
  ]
 },
 {
  "id": "p182",
  "nombre": "Taller de arquitectura de Computadoras",
  "foto": "panoramas/IMG_20261120_115707_00_merged.jpg",
  "lat": 19.5849722,
  "lng": -99.2832778,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 11:57",
  "descripcion": "",
  "caminos": [
   {
    "a": "p174",
    "yaw": -21.9
   },
   {
    "a": "p181",
    "yaw": 123.7
   },
   {
    "a": "p176",
    "yaw": -55.7
   }
  ]
 },
 {
  "id": "p183",
  "nombre": "ZONA DE CONFERENCIAS",
  "foto": "panoramas/IMG_20261120_123250_00_merged.jpg",
  "lat": 19.5840556,
  "lng": -99.2846389,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 12:32",
  "descripcion": "",
  "caminos": [
   {
    "a": "p149",
    "yaw": -108.9
   }
  ]
 },
 {
  "id": "p184",
  "nombre": "Punto 184",
  "foto": "panoramas/IMG_20261120_123540_00_merged.jpg",
  "lat": 19.5840556,
  "lng": -99.2845556,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 12:35",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p185",
  "nombre": "PL_BAJA_BIBLIO",
  "foto": "panoramas/IMG_20261120_123739_00_merged.jpg",
  "lat": 19.5841111,
  "lng": -99.2846667,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 12:37",
  "descripcion": "",
  "caminos": [
   {
    "a": "p148",
    "yaw": -158.9
   },
   {
    "a": "p186",
    "yaw": -57.6
   }
  ]
 },
 {
  "id": "p186",
  "nombre": "CAMINO_BAÑOS_M",
  "foto": "panoramas/IMG_20261120_123832_00_merged.jpg",
  "lat": 19.5841944,
  "lng": -99.2846111,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 12:38",
  "descripcion": "",
  "caminos": [
   {
    "a": "p185",
    "yaw": -119.3
   }
  ]
 },
 {
  "id": "p187",
  "nombre": "CASILLERO_AMERICANO",
  "foto": "panoramas/IMG_20261120_124122_00_merged.jpg",
  "lat": 19.5840556,
  "lng": -99.2844167,
  "angulo": 360,
  "norte": 198.1,
  "fecha": "2026-11-20 12:41",
  "descripcion": "",
  "caminos": [
   {
    "a": "p156",
    "yaw": -145.1
   },
   {
    "a": "p188",
    "yaw": 109.4
   },
   {
    "a": "p157",
    "yaw": -86.9
   }
  ]
 },
 {
  "id": "p188",
  "nombre": "ZONA_PING_PONG",
  "foto": "panoramas/IMG_20261120_124249_00_merged.jpg",
  "lat": 19.5840556,
  "lng": -99.2845278,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 12:42",
  "descripcion": "",
  "caminos": [
   {
    "a": "p187",
    "yaw": -134.7
   },
   {
    "a": "p189",
    "yaw": -27.4
   }
  ]
 },
 {
  "id": "p189",
  "nombre": "ALMACÉN_DEPORTES",
  "foto": "panoramas/IMG_20261120_124355_00_merged.jpg",
  "lat": 19.5840556,
  "lng": -99.2845556,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 12:43",
  "descripcion": "",
  "caminos": [
   {
    "a": "p188",
    "yaw": -114.5
   }
  ]
 },
 {
  "id": "p190",
  "nombre": "Punto 190",
  "foto": "panoramas/IMG_20261120_124608_00_merged.jpg",
  "lat": 19.5845027,
  "lng": -99.284716,
  "angulo": 360,
  "norte": 112.8,
  "fecha": "2026-11-20 12:46",
  "descripcion": "",
  "caminos": [
   {
    "a": "p192"
   },
   {
    "a": "p191"
   }
  ]
 },
 {
  "id": "p191",
  "nombre": "Punto 191",
  "foto": "panoramas/IMG_20261120_124725_00_merged.jpg",
  "lat": 19.5845583,
  "lng": -99.2848286,
  "angulo": 360,
  "norte": 120,
  "fecha": "2026-11-20 12:47",
  "descripcion": "",
  "caminos": [
   {
    "a": "p190"
   },
   {
    "a": "p165"
   }
  ]
 },
 {
  "id": "p192",
  "nombre": "Punto 192",
  "foto": "panoramas/IMG_20261120_124854_00_merged.jpg",
  "lat": 19.584533,
  "lng": -99.2846502,
  "angulo": 360,
  "norte": 346,
  "revisar": true,
  "fecha": "2026-11-20 12:48",
  "descripcion": "",
  "caminos": [
   {
    "a": "p020"
   },
   {
    "a": "p193"
   },
   {
    "a": "p190"
   }
  ]
 },
 {
  "id": "p193",
  "nombre": "Punto 193",
  "foto": "panoramas/IMG_20261120_125006_00_merged.jpg",
  "lat": 19.5845924,
  "lng": -99.2847066,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 12:50",
  "descripcion": "",
  "caminos": [
   {
    "a": "p192"
   },
   {
    "a": "p194"
   }
  ]
 },
 {
  "id": "p194",
  "nombre": "Punto 194",
  "foto": "panoramas/IMG_20261120_125124_00_merged.jpg",
  "lat": 19.5848056,
  "lng": -99.2848056,
  "angulo": 360,
  "norte": 165.2,
  "fecha": "2026-11-20 12:51",
  "descripcion": "",
  "caminos": [
   {
    "a": "p020"
   },
   {
    "a": "p193"
   },
   {
    "a": "p195"
   }
  ]
 },
 {
  "id": "p195",
  "nombre": "Punto 195",
  "foto": "panoramas/IMG_20261120_125237_00_merged.jpg",
  "lat": 19.5849444,
  "lng": -99.2848056,
  "angulo": 360,
  "norte": 277,
  "fecha": "2026-11-20 12:52",
  "descripcion": "",
  "caminos": [
   {
    "a": "p194"
   },
   {
    "a": "p196"
   }
  ]
 },
 {
  "id": "p196",
  "nombre": "Punto 196",
  "foto": "panoramas/IMG_20261120_125351_00_merged.jpg",
  "lat": 19.5850556,
  "lng": -99.2848056,
  "angulo": 360,
  "norte": 10,
  "revisar": true,
  "fecha": "2026-11-20 12:53",
  "descripcion": "",
  "caminos": [
   {
    "a": "p195"
   },
   {
    "a": "p197"
   }
  ]
 },
 {
  "id": "p197",
  "nombre": "Punto 197",
  "foto": "panoramas/IMG_20261120_125501_00_merged.jpg",
  "lat": 19.5852494,
  "lng": -99.284606,
  "angulo": 360,
  "norte": 322,
  "fecha": "2026-11-20 12:55",
  "descripcion": "",
  "caminos": [
   {
    "a": "p196"
   },
   {
    "a": "p198"
   }
  ]
 },
 {
  "id": "p198",
  "nombre": "Punto 198",
  "foto": "panoramas/IMG_20261120_125603_00_merged.jpg",
  "lat": 19.5853682,
  "lng": -99.2844772,
  "angulo": 360,
  "norte": 126,
  "revisar": true,
  "fecha": "2026-11-20 12:56",
  "descripcion": "",
  "caminos": [
   {
    "a": "p197"
   },
   {
    "a": "p199"
   },
   {
    "a": "p240"
   }
  ]
 },
 {
  "id": "p199",
  "nombre": "BANCAS ED_A",
  "foto": "panoramas/IMG_20261120_125757_00_merged.jpg",
  "lat": 19.5855,
  "lng": -99.2843333,
  "angulo": 360,
  "norte": 271.9,
  "fecha": "2026-11-20 12:57",
  "descripcion": "",
  "caminos": [
   {
    "a": "p198"
   },
   {
    "a": "p243"
   }
  ]
 },
 {
  "id": "p200",
  "nombre": "Entrada de Oficinas",
  "foto": "panoramas/IMG_20261120_130325_00_merged.jpg",
  "lat": 19.5848889,
  "lng": -99.2822778,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 13:03",
  "descripcion": "",
  "caminos": [
   {
    "a": "p046",
    "yaw": 23.7
   },
   {
    "a": "p201",
    "yaw": 112.5
   }
  ]
 },
 {
  "id": "p201",
  "nombre": "OFICINAS",
  "foto": "panoramas/IMG_20261120_130411_00_merged.jpg",
  "lat": 19.5849167,
  "lng": -99.2823056,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 13:04",
  "descripcion": "",
  "caminos": [
   {
    "a": "p200"
   }
  ]
 },
 {
  "id": "p202",
  "nombre": "Salones planta baja",
  "foto": "panoramas/IMG_20261120_130955_00_merged.jpg",
  "lat": 19.5850278,
  "lng": -99.2832778,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 13:09",
  "descripcion": "",
  "caminos": [
   {
    "a": "p172",
    "yaw": 54.3
   },
   {
    "a": "p179",
    "yaw": 84.2
   }
  ]
 },
 {
  "id": "p203",
  "nombre": "Entrada a Taller industrial",
  "foto": "panoramas/IMG_20261120_131507_00_merged.jpg",
  "lat": 19.5850278,
  "lng": -99.2832222,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 13:15",
  "descripcion": "",
  "caminos": [
   {
    "a": "p172",
    "yaw": 90.3
   },
   {
    "a": "p204",
    "yaw": 3.4
   }
  ]
 },
 {
  "id": "p204",
  "nombre": "Rampa industrial",
  "foto": "panoramas/IMG_20261120_131601_00_merged.jpg",
  "lat": 19.585,
  "lng": -99.2832222,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 13:16",
  "descripcion": "",
  "caminos": [
   {
    "a": "p203",
    "yaw": -148.5
   },
   {
    "a": "p205",
    "yaw": -49.7
   }
  ]
 },
 {
  "id": "p205",
  "nombre": "Oficinas ED-E",
  "foto": "panoramas/IMG_20261120_131658_00_merged.jpg",
  "lat": 19.5848889,
  "lng": -99.2832222,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 13:16",
  "descripcion": "",
  "caminos": [
   {
    "a": "p204",
    "yaw": 113
   },
   {
    "a": "p206",
    "yaw": 6.5
   }
  ]
 },
 {
  "id": "p206",
  "nombre": "Taladro de banco",
  "foto": "panoramas/IMG_20261120_131750_00_merged.jpg",
  "lat": 19.5848611,
  "lng": -99.2832222,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 13:17",
  "descripcion": "",
  "caminos": [
   {
    "a": "p205",
    "yaw": 117.7
   }
  ]
 },
 {
  "id": "p207",
  "nombre": "Punto 207",
  "foto": "panoramas/IMG_20261120_132214_00_merged.jpg",
  "lat": 19.5853353,
  "lng": -99.2830369,
  "angulo": 360,
  "norte": 24.2,
  "fecha": "2026-11-20 13:22",
  "descripcion": "",
  "caminos": [
   {
    "a": "p036"
   },
   {
    "a": "p208"
   }
  ]
 },
 {
  "id": "p208",
  "nombre": "Punto 208",
  "foto": "panoramas/IMG_20261120_132355_00_merged.jpg",
  "lat": 19.5854137,
  "lng": -99.283112,
  "angulo": 360,
  "norte": 28,
  "fecha": "2026-11-20 13:23",
  "descripcion": "",
  "caminos": [
   {
    "a": "p209"
   },
   {
    "a": "p210",
    "yaw": 30.3
   },
   {
    "a": "p207"
   }
  ]
 },
 {
  "id": "p209",
  "nombre": "Punto 209",
  "foto": "panoramas/IMG_20261120_132527_00_merged.jpg",
  "lat": 19.5853611,
  "lng": -99.2832222,
  "angulo": 360,
  "norte": 314.1,
  "fecha": "2026-11-20 13:25",
  "descripcion": "",
  "caminos": [
   {
    "a": "p031"
   },
   {
    "a": "p208"
   }
  ]
 },
 {
  "id": "p210",
  "nombre": "Edificio C",
  "foto": "panoramas/IMG_20261120_132654_00_merged.jpg",
  "lat": 19.5854768,
  "lng": -99.2830262,
  "angulo": 360,
  "norte": 58.6,
  "fecha": "2026-11-20 13:26",
  "descripcion": "",
  "caminos": [
   {
    "a": "p208"
   },
   {
    "a": "p211"
   },
   {
    "a": "p068",
    "yaw": -10.2
   }
  ]
 },
 {
  "id": "p211",
  "nombre": "Punto 211",
  "foto": "panoramas/IMG_20261120_152225_00_merged.jpg",
  "lat": 19.5855324,
  "lng": -99.2830932,
  "angulo": 360,
  "norte": 58.5,
  "revisar": true,
  "fecha": "2026-11-20 15:22",
  "descripcion": "",
  "caminos": [
   {
    "a": "p210"
   },
   {
    "a": "p212"
   }
  ]
 },
 {
  "id": "p212",
  "nombre": "Punto 212",
  "foto": "panoramas/IMG_20261120_152321_00_merged.jpg",
  "lat": 19.5855855,
  "lng": -99.2831334,
  "angulo": 360,
  "norte": 220.9,
  "fecha": "2026-11-20 15:23",
  "descripcion": "",
  "caminos": [
   {
    "a": "p211"
   },
   {
    "a": "p213"
   }
  ]
 },
 {
  "id": "p213",
  "nombre": "Punto 213",
  "foto": "panoramas/IMG_20261120_152413_00_merged.jpg",
  "lat": 19.5856411,
  "lng": -99.2831817,
  "angulo": 360,
  "norte": 106.3,
  "fecha": "2026-11-20 15:24",
  "descripcion": "",
  "caminos": [
   {
    "a": "p212"
   },
   {
    "a": "p214"
   }
  ]
 },
 {
  "id": "p214",
  "nombre": "Punto 214",
  "foto": "panoramas/IMG_20261120_152518_00_merged.jpg",
  "lat": 19.5857119,
  "lng": -99.2832059,
  "angulo": 360,
  "norte": 124.4,
  "revisar": true,
  "fecha": "2026-11-20 15:25",
  "descripcion": "",
  "caminos": [
   {
    "a": "p213"
   },
   {
    "a": "p215"
   }
  ]
 },
 {
  "id": "p215",
  "nombre": "Explanada Edificio B",
  "foto": "panoramas/IMG_20261120_152632_00_merged.jpg",
  "lat": 19.585823,
  "lng": -99.2832327,
  "angulo": 360,
  "norte": 291.5,
  "fecha": "2026-11-20 15:26",
  "descripcion": "",
  "caminos": [
   {
    "a": "p231"
   },
   {
    "a": "p214"
   },
   {
    "a": "p226"
   },
   {
    "a": "p227"
   },
   {
    "a": "p216",
    "yaw": 29.4
   }
  ]
 },
 {
  "id": "p216",
  "nombre": "Entrada Edificio B",
  "foto": "panoramas/IMG_20261120_152727_00_merged.jpg",
  "lat": 19.5858889,
  "lng": -99.2833333,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 15:27",
  "descripcion": "",
  "caminos": [
   {
    "a": "p215",
    "yaw": -31.5
   },
   {
    "a": "p217",
    "yaw": 144.7
   }
  ]
 },
 {
  "id": "p217",
  "nombre": "Cruce Edificio B",
  "foto": "panoramas/IMG_20261120_152834_00_merged.jpg",
  "lat": 19.586,
  "lng": -99.2833056,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 15:28",
  "descripcion": "",
  "caminos": [
   {
    "a": "p216",
    "yaw": 16.8
   },
   {
    "a": "p219",
    "yaw": 105.1
   },
   {
    "a": "p220",
    "yaw": -147.3
   }
  ]
 },
 {
  "id": "p218",
  "nombre": "Punto 218",
  "foto": "panoramas/IMG_20261120_153020_00_merged.jpg",
  "lat": 19.5859722,
  "lng": -99.28325,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 15:30",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p219",
  "nombre": "Salones planta baja",
  "foto": "panoramas/IMG_20261120_153220_00_merged.jpg",
  "lat": 19.5859167,
  "lng": -99.2833889,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 15:32",
  "descripcion": "",
  "caminos": [
   {
    "a": "p217",
    "yaw": 20.7
   }
  ]
 },
 {
  "id": "p220",
  "nombre": "Escaleras",
  "foto": "panoramas/IMG_20261120_153352_00_merged.jpg",
  "lat": 19.5859722,
  "lng": -99.2833611,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 15:33",
  "descripcion": "",
  "caminos": [
   {
    "a": "p224"
   },
   {
    "a": "p217"
   }
  ]
 },
 {
  "id": "p221",
  "nombre": "Baños planta alta",
  "foto": "panoramas/IMG_20261120_153610_00_merged.jpg",
  "lat": 19.586,
  "lng": -99.2832778,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 15:36",
  "descripcion": "",
  "caminos": [
   {
    "a": "p224",
    "yaw": 93.7
   },
   {
    "a": "p222",
    "yaw": -87.4
   },
   {
    "a": "p225",
    "yaw": -15.5
   }
  ]
 },
 {
  "id": "p222",
  "nombre": "Enfermería",
  "foto": "panoramas/IMG_20261120_153719_00_merged.jpg",
  "lat": 19.5859722,
  "lng": -99.28325,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 15:37",
  "descripcion": "",
  "caminos": [
   {
    "a": "p221",
    "yaw": 97.5
   }
  ]
 },
 {
  "id": "p223",
  "nombre": "Salones planta alta",
  "foto": "panoramas/IMG_20261120_153943_00_merged.jpg",
  "lat": 19.5858889,
  "lng": -99.2833889,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 15:39",
  "descripcion": "",
  "caminos": [
   {
    "a": "p224",
    "yaw": -175.4
   }
  ]
 },
 {
  "id": "p224",
  "nombre": "Centro planta alta",
  "foto": "panoramas/IMG_20261120_154115_00_merged.jpg",
  "lat": 19.5859722,
  "lng": -99.2832778,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 15:41",
  "descripcion": "",
  "caminos": [
   {
    "a": "p223",
    "yaw": 110.3
   },
   {
    "a": "p221",
    "yaw": -67.6
   },
   {
    "a": "p220",
    "yaw": -166.8
   }
  ]
 },
 {
  "id": "p225",
  "nombre": "Salón B-210",
  "foto": "panoramas/IMG_20261120_154257_00_merged.jpg",
  "lat": 19.5859444,
  "lng": -99.2833333,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 15:42",
  "descripcion": "",
  "caminos": [
   {
    "a": "p221",
    "yaw": 92.7
   }
  ]
 },
 {
  "id": "p226",
  "nombre": "Punto 226",
  "foto": "panoramas/IMG_20261120_154451_00_merged.jpg",
  "lat": 19.5859267,
  "lng": -99.2831522,
  "angulo": 360,
  "norte": 81.6,
  "fecha": "2026-11-20 15:44",
  "descripcion": "",
  "caminos": [
   {
    "a": "p228"
   },
   {
    "a": "p215"
   }
  ]
 },
 {
  "id": "p227",
  "nombre": "Punto 227",
  "foto": "panoramas/IMG_20261120_154551_00_merged.jpg",
  "lat": 19.5859064,
  "lng": -99.2830731,
  "angulo": 360,
  "norte": 221,
  "fecha": "2026-11-20 15:45",
  "descripcion": "",
  "caminos": [
   {
    "a": "p228"
   },
   {
    "a": "p215"
   }
  ]
 },
 {
  "id": "p228",
  "nombre": "Punto 228",
  "foto": "panoramas/IMG_20261120_154651_00_merged.jpg",
  "lat": 19.5859961,
  "lng": -99.2830718,
  "angulo": 360,
  "norte": 146.7,
  "fecha": "2026-11-20 15:46",
  "descripcion": "",
  "caminos": [
   {
    "a": "p229"
   },
   {
    "a": "p227"
   },
   {
    "a": "p226"
   }
  ]
 },
 {
  "id": "p229",
  "nombre": "Punto 229",
  "foto": "panoramas/IMG_20261120_154807_00_merged.jpg",
  "lat": 19.5860341,
  "lng": -99.2830208,
  "angulo": 360,
  "norte": 275.6,
  "fecha": "2026-11-20 15:48",
  "descripcion": "",
  "caminos": [
   {
    "a": "p063"
   },
   {
    "a": "p228"
   },
   {
    "a": "p262"
   }
  ]
 },
 {
  "id": "p230",
  "nombre": "Punto 230",
  "foto": "panoramas/IMG_20261120_155025_00_merged.jpg",
  "lat": 19.5855148,
  "lng": -99.2835572,
  "angulo": 360,
  "norte": 333,
  "fecha": "2026-11-20 15:50",
  "descripcion": "",
  "caminos": [
   {
    "a": "p233"
   },
   {
    "a": "p028"
   }
  ]
 },
 {
  "id": "p231",
  "nombre": "Punto 231",
  "foto": "panoramas/IMG_20261120_155213_00_merged.jpg",
  "lat": 19.5857346,
  "lng": -99.2833909,
  "angulo": 360,
  "norte": 229,
  "fecha": "2026-11-20 15:52",
  "descripcion": "",
  "caminos": [
   {
    "a": "p232"
   },
   {
    "a": "p215"
   }
  ]
 },
 {
  "id": "p232",
  "nombre": "Punto 232",
  "foto": "panoramas/IMG_20261120_155335_00_merged.jpg",
  "lat": 19.5856563,
  "lng": -99.2835304,
  "angulo": 360,
  "norte": 246,
  "fecha": "2026-11-20 15:53",
  "descripcion": "",
  "caminos": [
   {
    "a": "p233"
   },
   {
    "a": "p231"
   }
  ]
 },
 {
  "id": "p233",
  "nombre": "Punto 233",
  "foto": "panoramas/IMG_20261120_155418_00_merged.jpg",
  "lat": 19.5856032,
  "lng": -99.283627,
  "angulo": 360,
  "norte": 0,
  "fecha": "2026-11-20 15:54",
  "descripcion": "",
  "caminos": [
   {
    "a": "p234"
   },
   {
    "a": "p230"
   },
   {
    "a": "p094"
   },
   {
    "a": "p232"
   }
  ]
 },
 {
  "id": "p234",
  "nombre": "Punto 234",
  "foto": "panoramas/IMG_20261120_155542_00_merged.jpg",
  "lat": 19.5855274,
  "lng": -99.2837155,
  "angulo": 360,
  "norte": 13,
  "fecha": "2026-11-20 15:55",
  "descripcion": "",
  "caminos": [
   {
    "a": "p235"
   },
   {
    "a": "p233"
   }
  ]
 },
 {
  "id": "p235",
  "nombre": "Punto 235",
  "foto": "panoramas/IMG_20261120_155647_00_merged.jpg",
  "lat": 19.5854465,
  "lng": -99.2838067,
  "angulo": 360,
  "norte": 23.5,
  "fecha": "2026-11-20 15:56",
  "descripcion": "",
  "caminos": [
   {
    "a": "p237"
   },
   {
    "a": "p234"
   },
   {
    "a": "p236"
   }
  ]
 },
 {
  "id": "p236",
  "nombre": "Punto 236",
  "foto": "panoramas/IMG_20261120_155742_00_merged.jpg",
  "lat": 19.5854364,
  "lng": -99.2836699,
  "angulo": 360,
  "norte": 47,
  "fecha": "2026-11-20 15:57",
  "descripcion": "",
  "caminos": [
   {
    "a": "p235"
   },
   {
    "a": "p028"
   }
  ]
 },
 {
  "id": "p237",
  "nombre": "Punto 237",
  "foto": "panoramas/IMG_20261120_155903_00_merged.jpg",
  "lat": 19.5853745,
  "lng": -99.2839046,
  "angulo": 360,
  "norte": 181.3,
  "fecha": "2026-11-20 15:59",
  "descripcion": "",
  "caminos": [
   {
    "a": "p241"
   },
   {
    "a": "p239"
   },
   {
    "a": "p235"
   },
   {
    "a": "p238"
   }
  ]
 },
 {
  "id": "p238",
  "nombre": "Punto 238",
  "foto": "panoramas/IMG_20261120_160007_00_merged.jpg",
  "lat": 19.5852974,
  "lng": -99.2838818,
  "angulo": 360,
  "norte": 105.4,
  "fecha": "2026-11-20 16:00",
  "descripcion": "",
  "caminos": [
   {
    "a": "p237"
   },
   {
    "a": "p026"
   }
  ]
 },
 {
  "id": "p239",
  "nombre": "Punto 239",
  "foto": "panoramas/IMG_20261120_160115_00_merged.jpg",
  "lat": 19.5853202,
  "lng": -99.2841446,
  "angulo": 360,
  "norte": 337.9,
  "fecha": "2026-11-20 16:01",
  "descripcion": "",
  "caminos": [
   {
    "a": "p240"
   },
   {
    "a": "p237"
   }
  ]
 },
 {
  "id": "p240",
  "nombre": "Punto 240",
  "foto": "panoramas/IMG_20261120_160230_00_merged.jpg",
  "lat": 19.5853202,
  "lng": -99.2842788,
  "angulo": 360,
  "norte": 349,
  "revisar": true,
  "fecha": "2026-11-20 16:02",
  "descripcion": "",
  "caminos": [
   {
    "a": "p198"
   },
   {
    "a": "p239"
   }
  ]
 },
 {
  "id": "p241",
  "nombre": "Punto 241",
  "foto": "panoramas/IMG_20261120_160427_00_merged.jpg",
  "lat": 19.5855021,
  "lng": -99.2839703,
  "angulo": 360,
  "norte": 121,
  "fecha": "2026-11-20 16:04",
  "descripcion": "",
  "caminos": [
   {
    "a": "p242"
   },
   {
    "a": "p237"
   }
  ]
 },
 {
  "id": "p242",
  "nombre": "Hacia la cancha de voleibol",
  "foto": "panoramas/IMG_20261120_160543_00_merged.jpg",
  "lat": 19.5855703,
  "lng": -99.2840213,
  "angulo": 360,
  "norte": 232,
  "revisar": true,
  "fecha": "2026-11-20 16:05",
  "descripcion": "",
  "caminos": [
   {
    "a": "p243"
   },
   {
    "a": "p241"
   }
  ]
 },
 {
  "id": "p243",
  "nombre": "Edificio A",
  "foto": "panoramas/IMG_20261120_160714_00_merged.jpg",
  "lat": 19.5856259,
  "lng": -99.2840695,
  "angulo": 360,
  "norte": 112,
  "fecha": "2026-11-20 16:07",
  "descripcion": "Control Escolar, Dirección, Subdirección, Extensión y Vinculación, Servicio Social, Evaluación Profesional.",
  "caminos": [
   {
    "a": "p261"
   },
   {
    "a": "p199"
   },
   {
    "a": "p242"
   },
   {
    "a": "p244"
   }
  ]
 },
 {
  "id": "p244",
  "nombre": "ENTRADA ED_A",
  "foto": "panoramas/IMG_20261120_160844_00_merged.jpg",
  "lat": 19.5857222,
  "lng": -99.2841389,
  "angulo": 360,
  "norte": 180,
  "interior": true,
  "fecha": "2026-11-20 16:08",
  "descripcion": "",
  "caminos": [
   {
    "a": "p245",
    "yaw": 140.5
   },
   {
    "a": "p243"
   }
  ]
 },
 {
  "id": "p245",
  "nombre": "ED_A PLANTA BAJA",
  "foto": "panoramas/IMG_20261120_161025_00_merged.jpg",
  "lat": 19.58575,
  "lng": -99.2841944,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 16:10",
  "descripcion": "",
  "caminos": [
   {
    "a": "p244",
    "yaw": -110.3
   },
   {
    "a": "p246",
    "yaw": -23.6
   },
   {
    "a": "p253",
    "yaw": 86.7
   },
   {
    "a": "p252",
    "yaw": 163.6
   }
  ]
 },
 {
  "id": "p246",
  "nombre": "DEPARTAMENTO DE EVALUACIÓN PROFESIONAL",
  "foto": "panoramas/IMG_20261120_161251_00_merged.jpg",
  "lat": 19.5857222,
  "lng": -99.2841944,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 16:12",
  "descripcion": "",
  "caminos": [
   {
    "a": "p249",
    "yaw": 66.3
   },
   {
    "a": "p248",
    "yaw": 76.9
   },
   {
    "a": "p245",
    "yaw": -111.1
   }
  ]
 },
 {
  "id": "p247",
  "nombre": "Punto 247",
  "foto": "panoramas/IMG_20261120_161622_00_merged.jpg",
  "lat": 19.5857222,
  "lng": -99.2843056,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 16:16",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p248",
  "nombre": "EXTENSIÓN Y VINCULACIÓN",
  "foto": "panoramas/IMG_20261120_161720_00_merged.jpg",
  "lat": 19.5857222,
  "lng": -99.2843056,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 16:17",
  "descripcion": "",
  "caminos": [
   {
    "a": "p246",
    "yaw": -140
   },
   {
    "a": "p249",
    "yaw": -43.4
   }
  ]
 },
 {
  "id": "p249",
  "nombre": "SALA DE JUNTAS",
  "foto": "panoramas/IMG_20261120_161929_00_merged.jpg",
  "lat": 19.5856667,
  "lng": -99.2842778,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 16:19",
  "descripcion": "",
  "caminos": [
   {
    "a": "p246",
    "yaw": -91.3
   },
   {
    "a": "p250",
    "yaw": 165
   },
   {
    "a": "p248",
    "yaw": -113.3
   }
  ]
 },
 {
  "id": "p250",
  "nombre": "ZONA DE DOCENTES ED_A",
  "foto": "panoramas/IMG_20261120_162036_00_merged.jpg",
  "lat": 19.5856389,
  "lng": -99.2843333,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 16:20",
  "descripcion": "",
  "caminos": [
   {
    "a": "p249",
    "yaw": -39.3
   }
  ]
 },
 {
  "id": "p251",
  "nombre": "Punto 251",
  "foto": "panoramas/IMG_20261120_162304_00_merged.jpg",
  "lat": 19.5858056,
  "lng": -99.2840833,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 16:23",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p252",
  "nombre": "ZONA MATERIAL DE HARDWARE",
  "foto": "panoramas/IMG_20261120_162408_00_merged.jpg",
  "lat": 19.5858056,
  "lng": -99.2840833,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 16:24",
  "descripcion": "",
  "caminos": [
   {
    "a": "p245",
    "yaw": 105.4
   }
  ]
 },
 {
  "id": "p253",
  "nombre": "ESCALERAS PUNTO CENTRAL",
  "foto": "panoramas/IMG_20261120_162546_00_merged.jpg",
  "lat": 19.5858056,
  "lng": -99.2841667,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 16:25",
  "descripcion": "",
  "caminos": [
   {
    "a": "p245",
    "yaw": -79.5
   },
   {
    "a": "p258"
   }
  ]
 },
 {
  "id": "p254",
  "nombre": "Punto 254",
  "foto": "panoramas/IMG_20261120_162710_00_merged.jpg",
  "lat": 19.5858056,
  "lng": -99.2841111,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 16:27",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p255",
  "nombre": "Punto 255",
  "foto": "panoramas/IMG_20261120_162822_00_merged.jpg",
  "lat": 19.5858056,
  "lng": -99.2841111,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 16:28",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p256",
  "nombre": "DEPARTAMENTO DE CONTROL ESCOLAR",
  "foto": "panoramas/IMG_20261120_162921_00_merged.jpg",
  "lat": 19.5857778,
  "lng": -99.2841111,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 16:29",
  "descripcion": "",
  "caminos": [
   {
    "a": "p258",
    "yaw": -74.9
   },
   {
    "a": "p257",
    "yaw": -175.4
   }
  ]
 },
 {
  "id": "p257",
  "nombre": "SALÓN DE REDES",
  "foto": "panoramas/IMG_20261120_163058_00_merged.jpg",
  "lat": 19.5858333,
  "lng": -99.2840278,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 16:30",
  "descripcion": "",
  "caminos": [
   {
    "a": "p256"
   }
  ]
 },
 {
  "id": "p258",
  "nombre": "PLANTA ALTA ED_A",
  "foto": "panoramas/IMG_20261120_163206_00_merged.jpg",
  "lat": 19.5857778,
  "lng": -99.2842222,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 16:32",
  "descripcion": "",
  "caminos": [
   {
    "a": "p253",
    "yaw": -93.9
   },
   {
    "a": "p256",
    "yaw": -66.7
   }
  ]
 },
 {
  "id": "p259",
  "nombre": "Punto 259",
  "foto": "panoramas/IMG_20261120_163315_00_merged.jpg",
  "lat": 19.5856944,
  "lng": -99.2842222,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 16:33",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p260",
  "nombre": "Punto 260",
  "foto": "panoramas/IMG_20261120_163437_00_merged.jpg",
  "lat": 19.5857222,
  "lng": -99.28425,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "fecha": "2026-11-20 16:34",
  "descripcion": "",
  "caminos": []
 },
 {
  "id": "p261",
  "nombre": "RUTA CASCO UNO",
  "foto": "panoramas/IMG_20261120_163748_00_merged.jpg",
  "lat": 19.5856667,
  "lng": -99.2839444,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 16:37",
  "descripcion": "",
  "caminos": [
   {
    "a": "p096",
    "yaw": -69.4
   },
   {
    "a": "p243"
   }
  ]
 },
 {
  "id": "p262",
  "nombre": "Punto 262",
  "foto": "panoramas/IMG_20261130_094925_cel.jpg",
  "lat": 19.5860985,
  "lng": -99.2828947,
  "angulo": 360,
  "norte": 321.1,
  "revisar": true,
  "fecha": "2026-11-30 09:49",
  "descripcion": "",
  "caminos": [
   {
    "a": "p263"
   },
   {
    "a": "p229"
   },
   {
    "a": "p266"
   },
   {
    "a": "p053"
   }
  ]
 },
 {
  "id": "p263",
  "nombre": "Punto 263",
  "foto": "panoramas/IMG_20261130_095046_cel.jpg",
  "lat": 19.586379,
  "lng": -99.283112,
  "angulo": 360,
  "norte": 311,
  "revisar": true,
  "fecha": "2026-11-30 09:50",
  "descripcion": "",
  "caminos": [
   {
    "a": "p062"
   },
   {
    "a": "p060"
   },
   {
    "a": "p262"
   },
   {
    "a": "p265"
   }
  ]
 },
 {
  "id": "p265",
  "nombre": "Punto 265",
  "foto": "panoramas/IMG_20261130_095344_cel.jpg",
  "lat": 19.5864118,
  "lng": -99.2829323,
  "angulo": 360,
  "norte": 316.3,
  "revisar": true,
  "fecha": "2026-11-30 09:53",
  "descripcion": "",
  "caminos": [
   {
    "a": "p263"
   }
  ]
 },
 {
  "id": "p266",
  "nombre": "Punto 266",
  "foto": "panoramas/IMG_20261130_095449_cel.jpg",
  "lat": 19.5861743,
  "lng": -99.2826962,
  "angulo": 360,
  "norte": 316.5,
  "revisar": true,
  "fecha": "2026-11-30 09:54",
  "descripcion": "",
  "caminos": [
   {
    "a": "p262"
   }
  ]
 }
];

const PROFESORES = [];
