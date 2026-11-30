// Recorrido 360 · actualizado el 30/11/2026 14:48 (se agregaron las fotos del 20 de noviembre)
// norte = hacia dónde (en grados, 0 = norte, 90 = este) mira el centro de la foto. null = falta orientar.
// Las flechas se calculan solas con lat/lng y norte. Un camino con "yaw" usa ese valor fijo.
const VERSION_DATOS = '202611301448';
const INICIO = 'p018';
const PUNTOS = [
 {
  "id": "p001",
  "nombre": "Punto 1",
  "foto": "panoramas/IMG_20261107_121358_00_merged.jpg",
  "lat": 19.5828889,
  "lng": -99.2806389,
  "angulo": 360,
  "norte": null,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 12:13",
  "descripcion": "",
  "caminos": [
   {
    "a": "p002"
   }
  ]
 },
 {
  "id": "p002",
  "nombre": "Punto 2",
  "foto": "panoramas/IMG_20261107_121925_00_merged.jpg",
  "lat": 19.5828333,
  "lng": -99.2810833,
  "angulo": 360,
  "norte": 85.0,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 12:19",
  "descripcion": "",
  "caminos": [
   {
    "a": "p003"
   },
   {
    "a": "p001"
   }
  ]
 },
 {
  "id": "p003",
  "nombre": "Punto 3",
  "foto": "panoramas/IMG_20261107_122256_00_merged.jpg",
  "lat": 19.5827778,
  "lng": -99.2813056,
  "angulo": 360,
  "norte": null,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 12:22",
  "descripcion": "",
  "caminos": [
   {
    "a": "p002"
   },
   {
    "a": "p004"
   }
  ]
 },
 {
  "id": "p004",
  "nombre": "Punto 4",
  "foto": "panoramas/IMG_20261107_122602_00_merged.jpg",
  "lat": 19.5828611,
  "lng": -99.2819444,
  "angulo": 360,
  "norte": 275.0,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 12:26",
  "descripcion": "",
  "caminos": [
   {
    "a": "p005"
   },
   {
    "a": "p003"
   }
  ]
 },
 {
  "id": "p005",
  "nombre": "Punto 5",
  "foto": "panoramas/IMG_20261107_122839_00_merged.jpg",
  "lat": 19.5829722,
  "lng": -99.2824722,
  "angulo": 360,
  "norte": 272.4,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 12:28",
  "descripcion": "",
  "caminos": [
   {
    "a": "p004"
   },
   {
    "a": "p006"
   }
  ]
 },
 {
  "id": "p006",
  "nombre": "Punto 6",
  "foto": "panoramas/IMG_20261107_123041_00_merged.jpg",
  "lat": 19.5830278,
  "lng": -99.2832222,
  "angulo": 360,
  "norte": 277.4,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 12:30",
  "descripcion": "",
  "caminos": [
   {
    "a": "p007"
   },
   {
    "a": "p005"
   }
  ]
 },
 {
  "id": "p007",
  "nombre": "Punto 7",
  "foto": "panoramas/IMG_20261107_123204_00_merged.jpg",
  "lat": 19.5831667,
  "lng": -99.2833333,
  "angulo": 360,
  "norte": 206.3,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 12:32",
  "descripcion": "",
  "caminos": [
   {
    "a": "p006"
   },
   {
    "a": "p008"
   }
  ]
 },
 {
  "id": "p008",
  "nombre": "Punto 8",
  "foto": "panoramas/IMG_20261107_123918_00_merged.jpg",
  "lat": 19.5834444,
  "lng": -99.2831944,
  "angulo": 360,
  "norte": 295.9,
  "interior": false,
  "revisar": false,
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
  "nombre": "Punto 9",
  "foto": "panoramas/IMG_20261107_124435_00_merged.jpg",
  "lat": 19.5833889,
  "lng": -99.2835,
  "angulo": 360,
  "norte": 153.8,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 12:44",
  "descripcion": "",
  "caminos": [
   {
    "a": "p008"
   },
   {
    "a": "p010"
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
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 12:53",
  "descripcion": "",
  "caminos": [
   {
    "a": "p011"
   },
   {
    "a": "p009"
   }
  ]
 },
 {
  "id": "p011",
  "nombre": "Punto 11",
  "foto": "panoramas/IMG_20261107_125358_00_merged.jpg",
  "lat": 19.5836667,
  "lng": -99.2837222,
  "angulo": 360,
  "norte": 14.9,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 12:53",
  "descripcion": "",
  "caminos": [
   {
    "a": "p010"
   },
   {
    "a": "p012"
   }
  ]
 },
 {
  "id": "p012",
  "nombre": "Punto 12",
  "foto": "panoramas/IMG_20261107_125621_00_merged.jpg",
  "lat": 19.5837222,
  "lng": -99.2838333,
  "angulo": 360,
  "norte": 196.8,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 12:56",
  "descripcion": "",
  "caminos": [
   {
    "a": "p011"
   },
   {
    "a": "p013"
   }
  ]
 },
 {
  "id": "p013",
  "nombre": "Punto 13",
  "foto": "panoramas/IMG_20261107_125909_00_merged.jpg",
  "lat": 19.5839444,
  "lng": -99.2839722,
  "angulo": 360,
  "norte": 127.9,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 12:59",
  "descripcion": "",
  "caminos": [
   {
    "a": "p012"
   },
   {
    "a": "p014"
   }
  ]
 },
 {
  "id": "p014",
  "nombre": "Punto 14",
  "foto": "panoramas/IMG_20261107_130059_00_merged.jpg",
  "lat": 19.5836111,
  "lng": -99.2840278,
  "angulo": 360,
  "norte": 186.8,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 13:00",
  "descripcion": "",
  "caminos": [
   {
    "a": "p013"
   },
   {
    "a": "p015"
   }
  ]
 },
 {
  "id": "p015",
  "nombre": "Punto 15",
  "foto": "panoramas/IMG_20261107_130354_00_merged.jpg",
  "lat": 19.5841111,
  "lng": -99.2841389,
  "angulo": 360,
  "norte": 165.7,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 13:03",
  "descripcion": "",
  "caminos": [
   {
    "a": "p016"
   },
   {
    "a": "p014"
   }
  ]
 },
 {
  "id": "p016",
  "nombre": "Punto 16",
  "foto": "panoramas/IMG_20261107_130601_00_merged.jpg",
  "lat": 19.5843056,
  "lng": -99.2843056,
  "angulo": 360,
  "norte": 31.3,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 13:06",
  "descripcion": "",
  "caminos": [
   {
    "a": "p017"
   },
   {
    "a": "p015"
   }
  ]
 },
 {
  "id": "p017",
  "nombre": "Punto 17",
  "foto": "panoramas/IMG_20261107_130729_00_merged.jpg",
  "lat": 19.5843056,
  "lng": -99.2844444,
  "angulo": 360,
  "norte": null,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 13:07",
  "descripcion": "",
  "caminos": [
   {
    "a": "p016"
   },
   {
    "a": "p018"
   },
   {
    "a": "p156"
   }
  ]
 },
 {
  "id": "p018",
  "nombre": "Punto 18",
  "foto": "panoramas/IMG_20261107_130858_00_merged.jpg",
  "lat": 19.5843611,
  "lng": -99.2846111,
  "angulo": 360,
  "norte": 208.4,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 13:08",
  "descripcion": "",
  "caminos": [
   {
    "a": "p019"
   },
   {
    "a": "p017"
   },
   {
    "a": "p147"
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
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 13:11",
  "descripcion": "",
  "caminos": [
   {
    "a": "p020"
   },
   {
    "a": "p018"
   }
  ]
 },
 {
  "id": "p020",
  "nombre": "Punto 20",
  "foto": "panoramas/IMG_20261107_131323_00_merged.jpg",
  "lat": 19.5845556,
  "lng": -99.2845833,
  "angulo": 360,
  "norte": 176.4,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 13:13",
  "descripcion": "",
  "caminos": [
   {
    "a": "p019"
   },
   {
    "a": "p021"
   },
   {
    "a": "p192"
   }
  ]
 },
 {
  "id": "p021",
  "nombre": "Punto 21",
  "foto": "panoramas/IMG_20261107_131542_00_merged.jpg",
  "lat": 19.5847222,
  "lng": -99.2844167,
  "angulo": 360,
  "norte": 302.9,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 13:15",
  "descripcion": "",
  "caminos": [
   {
    "a": "p020"
   },
   {
    "a": "p022"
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
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 13:17",
  "descripcion": "",
  "caminos": [
   {
    "a": "p023"
   },
   {
    "a": "p021"
   },
   {
    "a": "p146"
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
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 13:19",
  "descripcion": "",
  "caminos": [
   {
    "a": "p024"
   },
   {
    "a": "p022"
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
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 13:20",
  "descripcion": "",
  "caminos": [
   {
    "a": "p025"
   },
   {
    "a": "p023"
   }
  ]
 },
 {
  "id": "p025",
  "nombre": "Punto 25",
  "foto": "panoramas/IMG_20261107_132226_00_merged.jpg",
  "lat": 19.5851111,
  "lng": -99.2839722,
  "angulo": 360,
  "norte": null,
  "interior": false,
  "revisar": false,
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
  "lat": 19.5851667,
  "lng": -99.2838889,
  "angulo": 360,
  "norte": 265.8,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 13:23",
  "descripcion": "",
  "caminos": [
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
  "lat": 19.5853333,
  "lng": -99.2836667,
  "angulo": 360,
  "norte": 49.7,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 13:25",
  "descripcion": "",
  "caminos": [
   {
    "a": "p026"
   },
   {
    "a": "p028"
   },
   {
    "a": "p236"
   }
  ]
 },
 {
  "id": "p028",
  "nombre": "Punto 28",
  "foto": "panoramas/IMG_20261107_132714_00_merged.jpg",
  "lat": 19.5855278,
  "lng": -99.2834444,
  "angulo": 360,
  "norte": 236.8,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 13:27",
  "descripcion": "",
  "caminos": [
   {
    "a": "p029"
   },
   {
    "a": "p027"
   },
   {
    "a": "p094"
   },
   {
    "a": "p233"
   }
  ]
 },
 {
  "id": "p029",
  "nombre": "Punto 29",
  "foto": "panoramas/IMG_20261107_132826_00_merged.jpg",
  "lat": 19.5853056,
  "lng": -99.2834167,
  "angulo": 360,
  "norte": 171.1,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 13:28",
  "descripcion": "",
  "caminos": [
   {
    "a": "p030"
   },
   {
    "a": "p028"
   }
  ]
 },
 {
  "id": "p030",
  "nombre": "Punto 30",
  "foto": "panoramas/IMG_20261107_132956_00_merged.jpg",
  "lat": 19.5852778,
  "lng": -99.2833889,
  "angulo": 360,
  "norte": 192.3,
  "interior": false,
  "revisar": false,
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
  "lat": 19.5852778,
  "lng": -99.2833333,
  "angulo": 360,
  "norte": 192.0,
  "interior": false,
  "revisar": true,
  "fecha": "2026-11-07 13:31",
  "descripcion": "",
  "caminos": [
   {
    "a": "p030"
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
  "lat": 19.5851667,
  "lng": -99.2832778,
  "angulo": 360,
  "norte": 336.1,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 13:33",
  "descripcion": "",
  "caminos": [
   {
    "a": "p033"
   },
   {
    "a": "p031"
   }
  ]
 },
 {
  "id": "p033",
  "nombre": "Punto 33",
  "foto": "panoramas/IMG_20261107_133440_00_merged.jpg",
  "lat": 19.5851111,
  "lng": -99.2831944,
  "angulo": 360,
  "norte": 274.5,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 13:34",
  "descripcion": "",
  "caminos": [
   {
    "a": "p034"
   },
   {
    "a": "p032"
   }
  ]
 },
 {
  "id": "p034",
  "nombre": "Punto 34",
  "foto": "panoramas/IMG_20261107_133616_00_merged.jpg",
  "lat": 19.5850556,
  "lng": -99.2831389,
  "angulo": 360,
  "norte": 144.2,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 13:36",
  "descripcion": "",
  "caminos": [
   {
    "a": "p035"
   },
   {
    "a": "p033"
   }
  ]
 },
 {
  "id": "p035",
  "nombre": "Punto 35",
  "foto": "panoramas/IMG_20261107_133732_00_merged.jpg",
  "lat": 19.5850556,
  "lng": -99.2830833,
  "angulo": 360,
  "norte": 251.8,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 13:37",
  "descripcion": "",
  "caminos": [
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
  "nombre": "Punto 36",
  "foto": "panoramas/IMG_20261107_133839_00_merged.jpg",
  "lat": 19.5851111,
  "lng": -99.2829444,
  "angulo": 360,
  "norte": 72.6,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 13:38",
  "descripcion": "",
  "caminos": [
   {
    "a": "p035"
   },
   {
    "a": "p037"
   }
  ]
 },
 {
  "id": "p037",
  "nombre": "Punto 37",
  "foto": "panoramas/IMG_20261107_143728_00_merged.jpg",
  "lat": 19.5853056,
  "lng": -99.2827778,
  "angulo": 360,
  "norte": null,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 14:37",
  "descripcion": "",
  "caminos": [
   {
    "a": "p038"
   },
   {
    "a": "p036"
   }
  ]
 },
 {
  "id": "p038",
  "nombre": "Punto 38",
  "foto": "panoramas/IMG_20261107_143842_00_merged.jpg",
  "lat": 19.5853889,
  "lng": -99.2826667,
  "angulo": 360,
  "norte": null,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 14:38",
  "descripcion": "",
  "caminos": [
   {
    "a": "p039"
   },
   {
    "a": "p037"
   }
  ]
 },
 {
  "id": "p039",
  "nombre": "Punto 39",
  "foto": "panoramas/IMG_20261107_143932_00_merged.jpg",
  "lat": 19.5853611,
  "lng": -99.2826667,
  "angulo": 360,
  "norte": 94.0,
  "interior": false,
  "revisar": true,
  "fecha": "2026-11-07 14:39",
  "descripcion": "",
  "caminos": [
   {
    "a": "p038"
   },
   {
    "a": "p040"
   }
  ]
 },
 {
  "id": "p040",
  "nombre": "Punto 40",
  "foto": "panoramas/IMG_20261107_144137_00_merged.jpg",
  "lat": 19.5851944,
  "lng": -99.2827222,
  "angulo": 360,
  "norte": null,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 14:41",
  "descripcion": "",
  "caminos": [
   {
    "a": "p039"
   },
   {
    "a": "p041"
   }
  ]
 },
 {
  "id": "p041",
  "nombre": "Punto 41",
  "foto": "panoramas/IMG_20261107_144244_00_merged.jpg",
  "lat": 19.5850556,
  "lng": -99.2825,
  "angulo": 360,
  "norte": 202.8,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 14:42",
  "descripcion": "",
  "caminos": [
   {
    "a": "p042"
   },
   {
    "a": "p040"
   },
   {
    "a": "p168"
   }
  ]
 },
 {
  "id": "p042",
  "nombre": "Punto 42",
  "foto": "panoramas/IMG_20261107_144346_00_merged.jpg",
  "lat": 19.5849722,
  "lng": -99.2825,
  "angulo": 360,
  "norte": 181.3,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 14:43",
  "descripcion": "",
  "caminos": [
   {
    "a": "p043"
   },
   {
    "a": "p041"
   }
  ]
 },
 {
  "id": "p043",
  "nombre": "Punto 43",
  "foto": "panoramas/IMG_20261107_144524_00_merged.jpg",
  "lat": 19.5849167,
  "lng": -99.2824444,
  "angulo": 360,
  "norte": 57.3,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 14:45",
  "descripcion": "",
  "caminos": [
   {
    "a": "p044"
   },
   {
    "a": "p042"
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
  "lat": 19.5849167,
  "lng": -99.2824444,
  "angulo": 360,
  "norte": 229.1,
  "interior": false,
  "revisar": false,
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
  "lat": 19.5849167,
  "lng": -99.2824444,
  "angulo": 360,
  "norte": 89.6,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 14:47",
  "descripcion": "",
  "caminos": [
   {
    "a": "p044"
   },
   {
    "a": "p046"
   },
   {
    "a": "p042"
   }
  ]
 },
 {
  "id": "p046",
  "nombre": "Punto 46",
  "foto": "panoramas/IMG_20261107_144758_00_merged.jpg",
  "lat": 19.5848889,
  "lng": -99.2824167,
  "angulo": 360,
  "norte": 11.8,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 14:47",
  "descripcion": "",
  "caminos": [
   {
    "a": "p045"
   },
   {
    "a": "p047"
   }
  ]
 },
 {
  "id": "p047",
  "nombre": "Punto 47",
  "foto": "panoramas/IMG_20261107_144940_00_merged.jpg",
  "lat": 19.5849444,
  "lng": -99.2826667,
  "angulo": 360,
  "norte": null,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 14:49",
  "descripcion": "",
  "caminos": [
   {
    "a": "p048"
   },
   {
    "a": "p046"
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
  "norte": null,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 14:50",
  "descripcion": "",
  "caminos": [
   {
    "a": "p049"
   },
   {
    "a": "p047"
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
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 14:52",
  "descripcion": "",
  "caminos": [
   {
    "a": "p050"
   },
   {
    "a": "p048"
   }
  ]
 },
 {
  "id": "p050",
  "nombre": "Punto 50",
  "foto": "panoramas/IMG_20261107_145303_00_merged.jpg",
  "lat": 19.58475,
  "lng": -99.2830833,
  "angulo": 360,
  "norte": null,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 14:53",
  "descripcion": "",
  "caminos": [
   {
    "a": "p049"
   },
   {
    "a": "p051"
   }
  ]
 },
 {
  "id": "p051",
  "nombre": "Punto 51",
  "foto": "panoramas/IMG_20261107_145416_00_merged.jpg",
  "lat": 19.5849444,
  "lng": -99.2831111,
  "angulo": 360,
  "norte": null,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 14:54",
  "descripcion": "",
  "caminos": [
   {
    "a": "p050"
   },
   {
    "a": "p052"
   }
  ]
 },
 {
  "id": "p052",
  "nombre": "Punto 52",
  "foto": "panoramas/IMG_20261107_145637_00_merged.jpg",
  "lat": 19.5851667,
  "lng": -99.2825,
  "angulo": 360,
  "norte": 152.4,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 14:56",
  "descripcion": "",
  "caminos": [
   {
    "a": "p053"
   },
   {
    "a": "p051"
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
  "norte": null,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-07 14:57",
  "descripcion": "",
  "caminos": [
   {
    "a": "p052"
   }
  ]
 },
 {
  "id": "p054",
  "nombre": "Punto 54",
  "foto": "panoramas/IMG_20261121_111749_00_merged.jpg",
  "lat": 19.5857222,
  "lng": -99.2844444,
  "angulo": 360,
  "norte": null,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-21 11:17",
  "descripcion": "",
  "caminos": [
   {
    "a": "p055"
   }
  ]
 },
 {
  "id": "p055",
  "nombre": "Punto 55",
  "foto": "panoramas/IMG_20261121_112023_00_merged.jpg",
  "lat": 19.5858333,
  "lng": -99.2843333,
  "angulo": 360,
  "norte": 246.9,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-21 11:20",
  "descripcion": "",
  "caminos": [
   {
    "a": "p054"
   },
   {
    "a": "p056"
   }
  ]
 },
 {
  "id": "p056",
  "nombre": "Punto 56",
  "foto": "panoramas/IMG_20261121_112201_00_merged.jpg",
  "lat": 19.5860278,
  "lng": -99.2841111,
  "angulo": 360,
  "norte": 334.0,
  "interior": false,
  "revisar": true,
  "fecha": "2026-11-21 11:22",
  "descripcion": "",
  "caminos": [
   {
    "a": "p055"
   },
   {
    "a": "p057"
   }
  ]
 },
 {
  "id": "p057",
  "nombre": "Punto 57",
  "foto": "panoramas/IMG_20261121_112307_00_merged.jpg",
  "lat": 19.58625,
  "lng": -99.2838333,
  "angulo": 360,
  "norte": 104.5,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-21 11:23",
  "descripcion": "",
  "caminos": [
   {
    "a": "p058"
   },
   {
    "a": "p056"
   }
  ]
 },
 {
  "id": "p058",
  "nombre": "Punto 58",
  "foto": "panoramas/IMG_20261121_112404_00_merged.jpg",
  "lat": 19.5862778,
  "lng": -99.2838333,
  "angulo": 360,
  "norte": 178.4,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-21 11:24",
  "descripcion": "",
  "caminos": [
   {
    "a": "p057"
   },
   {
    "a": "p059"
   }
  ]
 },
 {
  "id": "p059",
  "nombre": "Punto 59",
  "foto": "panoramas/IMG_20261121_112522_00_merged.jpg",
  "lat": 19.5864444,
  "lng": -99.2836667,
  "angulo": 360,
  "norte": 307.8,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-21 11:25",
  "descripcion": "",
  "caminos": [
   {
    "a": "p058"
   },
   {
    "a": "p060"
   }
  ]
 },
 {
  "id": "p060",
  "nombre": "Punto 60",
  "foto": "panoramas/IMG_20261121_112659_00_merged.jpg",
  "lat": 19.5863889,
  "lng": -99.28325,
  "angulo": 360,
  "norte": 278.0,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-21 11:26",
  "descripcion": "",
  "caminos": [
   {
    "a": "p061"
   },
   {
    "a": "p059"
   }
  ]
 },
 {
  "id": "p061",
  "nombre": "Punto 61",
  "foto": "panoramas/IMG_20261121_112814_00_merged.jpg",
  "lat": 19.5863056,
  "lng": -99.2834722,
  "angulo": 360,
  "norte": 290.3,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-21 11:28",
  "descripcion": "",
  "caminos": [
   {
    "a": "p062"
   },
   {
    "a": "p060"
   }
  ]
 },
 {
  "id": "p062",
  "nombre": "Punto 62",
  "foto": "panoramas/IMG_20261121_112948_00_merged.jpg",
  "lat": 19.5864167,
  "lng": -99.2833056,
  "angulo": 360,
  "norte": 275.7,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-21 11:29",
  "descripcion": "",
  "caminos": [
   {
    "a": "p061"
   },
   {
    "a": "p063"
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
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-21 11:30",
  "descripcion": "",
  "caminos": [
   {
    "a": "p064"
   },
   {
    "a": "p062"
   }
  ]
 },
 {
  "id": "p064",
  "nombre": "Punto 64",
  "foto": "panoramas/IMG_20261121_113155_00_merged.jpg",
  "lat": 19.5861944,
  "lng": -99.2831944,
  "angulo": 360,
  "norte": 45.9,
  "interior": false,
  "revisar": false,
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
  "lat": 19.5861944,
  "lng": -99.2831667,
  "angulo": 360,
  "norte": null,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-21 11:32",
  "descripcion": "",
  "caminos": [
   {
    "a": "p064"
   },
   {
    "a": "p066"
   }
  ]
 },
 {
  "id": "p066",
  "nombre": "Punto 66",
  "foto": "panoramas/IMG_20261121_113420_00_merged.jpg",
  "lat": 19.5861667,
  "lng": -99.2832778,
  "angulo": 360,
  "norte": 276.7,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-21 11:34",
  "descripcion": "",
  "caminos": [
   {
    "a": "p065"
   },
   {
    "a": "p067"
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
  "revisar": false,
  "fecha": "2026-11-21 11:37",
  "descripcion": "",
  "caminos": [
   {
    "a": "p068"
   },
   {
    "a": "p066"
   }
  ]
 },
 {
  "id": "p068",
  "nombre": "Punto 68",
  "foto": "panoramas/IMG_20261121_114037_00_merged.jpg",
  "lat": 19.5855833,
  "lng": -99.2828889,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 11:40",
  "descripcion": "",
  "caminos": [
   {
    "a": "p067"
   },
   {
    "a": "p069"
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
  "revisar": false,
  "fecha": "2026-11-21 11:43",
  "descripcion": "",
  "caminos": [
   {
    "a": "p070"
   },
   {
    "a": "p068"
   }
  ]
 },
 {
  "id": "p070",
  "nombre": "Punto 70",
  "foto": "panoramas/IMG_20261121_114506_00_merged.jpg",
  "lat": 19.5856389,
  "lng": -99.2828056,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 11:45",
  "descripcion": "",
  "caminos": [
   {
    "a": "p071"
   },
   {
    "a": "p069"
   }
  ]
 },
 {
  "id": "p071",
  "nombre": "Punto 71",
  "foto": "panoramas/IMG_20261121_114616_00_merged.jpg",
  "lat": 19.5855556,
  "lng": -99.2828333,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 11:46",
  "descripcion": "",
  "caminos": [
   {
    "a": "p072"
   },
   {
    "a": "p070"
   }
  ]
 },
 {
  "id": "p072",
  "nombre": "Punto 72",
  "foto": "panoramas/IMG_20261121_114826_00_merged.jpg",
  "lat": 19.5855556,
  "lng": -99.2828056,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 11:48",
  "descripcion": "",
  "caminos": [
   {
    "a": "p071"
   },
   {
    "a": "p073"
   }
  ]
 },
 {
  "id": "p073",
  "nombre": "Punto 73",
  "foto": "panoramas/IMG_20261121_115155_00_merged.jpg",
  "lat": 19.5856111,
  "lng": -99.2828611,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 11:51",
  "descripcion": "",
  "caminos": [
   {
    "a": "p074"
   },
   {
    "a": "p072"
   }
  ]
 },
 {
  "id": "p074",
  "nombre": "Punto 74",
  "foto": "panoramas/IMG_20261121_115252_00_merged.jpg",
  "lat": 19.5855556,
  "lng": -99.2828611,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 11:52",
  "descripcion": "",
  "caminos": [
   {
    "a": "p073"
   },
   {
    "a": "p075"
   }
  ]
 },
 {
  "id": "p075",
  "nombre": "Punto 75",
  "foto": "panoramas/IMG_20261121_115419_00_merged.jpg",
  "lat": 19.5856944,
  "lng": -99.283,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 11:54",
  "descripcion": "",
  "caminos": [
   {
    "a": "p076"
   },
   {
    "a": "p074"
   }
  ]
 },
 {
  "id": "p076",
  "nombre": "Punto 76",
  "foto": "panoramas/IMG_20261121_115501_00_merged.jpg",
  "lat": 19.5857222,
  "lng": -99.2829167,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 11:55",
  "descripcion": "",
  "caminos": [
   {
    "a": "p077"
   },
   {
    "a": "p075"
   }
  ]
 },
 {
  "id": "p077",
  "nombre": "Punto 77",
  "foto": "panoramas/IMG_20261121_115607_00_merged.jpg",
  "lat": 19.5857778,
  "lng": -99.2828889,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 11:56",
  "descripcion": "",
  "caminos": [
   {
    "a": "p076"
   },
   {
    "a": "p078"
   }
  ]
 },
 {
  "id": "p078",
  "nombre": "Punto 78",
  "foto": "panoramas/IMG_20261121_120119_00_merged.jpg",
  "lat": 19.5855833,
  "lng": -99.2827778,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 12:01",
  "descripcion": "",
  "caminos": [
   {
    "a": "p079"
   },
   {
    "a": "p077"
   }
  ]
 },
 {
  "id": "p079",
  "nombre": "Punto 79",
  "foto": "panoramas/IMG_20261121_120210_00_merged.jpg",
  "lat": 19.5855278,
  "lng": -99.2828333,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 12:02",
  "descripcion": "",
  "caminos": [
   {
    "a": "p080"
   },
   {
    "a": "p078"
   }
  ]
 },
 {
  "id": "p080",
  "nombre": "Punto 80",
  "foto": "panoramas/IMG_20261121_120259_00_merged.jpg",
  "lat": 19.5855278,
  "lng": -99.2827778,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 12:02",
  "descripcion": "",
  "caminos": [
   {
    "a": "p081"
   },
   {
    "a": "p079"
   }
  ]
 },
 {
  "id": "p081",
  "nombre": "Punto 81",
  "foto": "panoramas/IMG_20261121_120407_00_merged.jpg",
  "lat": 19.5855278,
  "lng": -99.2828056,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 12:04",
  "descripcion": "",
  "caminos": [
   {
    "a": "p080"
   },
   {
    "a": "p082"
   }
  ]
 },
 {
  "id": "p082",
  "nombre": "Punto 82",
  "foto": "panoramas/IMG_20261121_120712_00_merged.jpg",
  "lat": 19.5851389,
  "lng": -99.2828889,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 12:07",
  "descripcion": "",
  "caminos": [
   {
    "a": "p083"
   },
   {
    "a": "p081"
   }
  ]
 },
 {
  "id": "p083",
  "nombre": "Punto 83",
  "foto": "panoramas/IMG_20261121_120805_00_merged.jpg",
  "lat": 19.5851111,
  "lng": -99.2829167,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 12:08",
  "descripcion": "",
  "caminos": [
   {
    "a": "p082"
   },
   {
    "a": "p084"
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
  "revisar": false,
  "fecha": "2026-11-21 12:10",
  "descripcion": "",
  "caminos": [
   {
    "a": "p085"
   },
   {
    "a": "p083"
   }
  ]
 },
 {
  "id": "p085",
  "nombre": "Punto 85",
  "foto": "panoramas/IMG_20261121_121123_00_merged.jpg",
  "lat": 19.5851111,
  "lng": -99.28275,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 12:11",
  "descripcion": "",
  "caminos": [
   {
    "a": "p084"
   },
   {
    "a": "p086"
   }
  ]
 },
 {
  "id": "p086",
  "nombre": "Punto 86",
  "foto": "panoramas/IMG_20261121_121158_00_merged.jpg",
  "lat": 19.5851667,
  "lng": -99.2828333,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 12:11",
  "descripcion": "",
  "caminos": [
   {
    "a": "p087"
   },
   {
    "a": "p085"
   }
  ]
 },
 {
  "id": "p087",
  "nombre": "Punto 87",
  "foto": "panoramas/IMG_20261121_121329_00_merged.jpg",
  "lat": 19.5851667,
  "lng": -99.2828889,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 12:13",
  "descripcion": "",
  "caminos": [
   {
    "a": "p088"
   },
   {
    "a": "p086"
   }
  ]
 },
 {
  "id": "p088",
  "nombre": "Punto 88",
  "foto": "panoramas/IMG_20261121_121445_00_merged.jpg",
  "lat": 19.5851389,
  "lng": -99.2828611,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 12:14",
  "descripcion": "",
  "caminos": [
   {
    "a": "p089"
   },
   {
    "a": "p087"
   }
  ]
 },
 {
  "id": "p089",
  "nombre": "Punto 89",
  "foto": "panoramas/IMG_20261121_140611_00_merged.jpg",
  "lat": 19.5851389,
  "lng": -99.2828611,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 14:06",
  "descripcion": "",
  "caminos": [
   {
    "a": "p088"
   },
   {
    "a": "p090"
   }
  ]
 },
 {
  "id": "p090",
  "nombre": "Punto 90",
  "foto": "panoramas/IMG_20261121_140655_00_merged.jpg",
  "lat": 19.5851944,
  "lng": -99.2827778,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 14:06",
  "descripcion": "",
  "caminos": [
   {
    "a": "p091"
   },
   {
    "a": "p089"
   }
  ]
 },
 {
  "id": "p091",
  "nombre": "Punto 91",
  "foto": "panoramas/IMG_20261121_140727_00_merged.jpg",
  "lat": 19.5851944,
  "lng": -99.2828056,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 14:07",
  "descripcion": "",
  "caminos": [
   {
    "a": "p090"
   },
   {
    "a": "p092"
   }
  ]
 },
 {
  "id": "p092",
  "nombre": "Punto 92",
  "foto": "panoramas/IMG_20261121_140825_00_merged.jpg",
  "lat": 19.5850556,
  "lng": -99.283,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 14:08",
  "descripcion": "",
  "caminos": [
   {
    "a": "p093"
   },
   {
    "a": "p091"
   }
  ]
 },
 {
  "id": "p093",
  "nombre": "Punto 93",
  "foto": "panoramas/IMG_20261121_140909_00_merged.jpg",
  "lat": 19.5850833,
  "lng": -99.2829444,
  "angulo": 360,
  "norte": null,
  "interior": true,
  "revisar": false,
  "fecha": "2026-11-21 14:09",
  "descripcion": "",
  "caminos": [
   {
    "a": "p092"
   },
   {
    "a": "p094"
   }
  ]
 },
 {
  "id": "p094",
  "nombre": "Punto 94",
  "foto": "panoramas/IMG_20261121_141235_00_merged.jpg",
  "lat": 19.58575,
  "lng": -99.2836944,
  "angulo": 360,
  "norte": 109.9,
  "interior": false,
  "revisar": true,
  "fecha": "2026-11-21 14:12",
  "descripcion": "",
  "caminos": [
   {
    "a": "p095"
   },
   {
    "a": "p028"
   },
   {
    "a": "p093"
   },
   {
    "a": "p104"
   }
  ]
 },
 {
  "id": "p095",
  "nombre": "Punto 95",
  "foto": "panoramas/IMG_20261121_141340_00_merged.jpg",
  "lat": 19.5858611,
  "lng": -99.2837222,
  "angulo": 360,
  "norte": null,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-21 14:13",
  "descripcion": "",
  "caminos": [
   {
    "a": "p094"
   },
   {
    "a": "p096"
   },
   {
    "a": "p098"
   },
   {
    "a": "p105"
   },
   {
    "a": "p103"
   }
  ]
 },
 {
  "id": "p096",
  "nombre": "Punto 96",
  "foto": "panoramas/IMG_20261121_141434_00_merged.jpg",
  "lat": 19.5856944,
  "lng": -99.2839167,
  "angulo": 360,
  "norte": null,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-21 14:14",
  "descripcion": "",
  "caminos": [
   {
    "a": "p095"
   },
   {
    "a": "p097"
   },
   {
    "a": "p261"
   }
  ]
 },
 {
  "id": "p097",
  "nombre": "Punto 97",
  "foto": "panoramas/IMG_20261121_141532_00_merged.jpg",
  "lat": 19.5858889,
  "lng": -99.2836667,
  "angulo": 360,
  "norte": 300.3,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-21 14:15",
  "descripcion": "",
  "caminos": [
   {
    "a": "p098"
   },
   {
    "a": "p096"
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
  "interior": false,
  "revisar": true,
  "fecha": "2026-11-21 14:16",
  "descripcion": "",
  "caminos": [
   {
    "a": "p097"
   },
   {
    "a": "p099"
   },
   {
    "a": "p095"
   },
   {
    "a": "p103"
   }
  ]
 },
 {
  "id": "p099",
  "nombre": "Punto 99",
  "foto": "panoramas/IMG_20261121_141714_00_merged.jpg",
  "lat": 19.5859444,
  "lng": -99.2836389,
  "angulo": 360,
  "norte": 300.9,
  "interior": false,
  "revisar": true,
  "fecha": "2026-11-21 14:17",
  "descripcion": "",
  "caminos": [
   {
    "a": "p098"
   },
   {
    "a": "p100"
   }
  ]
 },
 {
  "id": "p100",
  "nombre": "Punto 100",
  "foto": "panoramas/IMG_20261121_141837_00_merged.jpg",
  "lat": 19.5860833,
  "lng": -99.2838333,
  "angulo": 360,
  "norte": 205.3,
  "interior": false,
  "revisar": true,
  "fecha": "2026-11-21 14:18",
  "descripcion": "",
  "caminos": [
   {
    "a": "p101"
   },
   {
    "a": "p099"
   }
  ]
 },
 {
  "id": "p101",
  "nombre": "Punto 101",
  "foto": "panoramas/IMG_20261121_141936_00_merged.jpg",
  "lat": 19.5860556,
  "lng": -99.2838056,
  "angulo": 360,
  "norte": null,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-21 14:19",
  "descripcion": "",
  "caminos": [
   {
    "a": "p100"
   },
   {
    "a": "p102"
   }
  ]
 },
 {
  "id": "p102",
  "nombre": "Punto 102",
  "foto": "panoramas/IMG_20261121_142034_00_merged.jpg",
  "lat": 19.5859444,
  "lng": -99.2840278,
  "angulo": 360,
  "norte": 105.8,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-21 14:20",
  "descripcion": "",
  "caminos": [
   {
    "a": "p101"
   },
   {
    "a": "p103"
   }
  ]
 },
 {
  "id": "p103",
  "nombre": "Punto 103",
  "foto": "panoramas/IMG_20261121_142210_00_merged.jpg",
  "lat": 19.5859167,
  "lng": -99.2837778,
  "angulo": 360,
  "norte": 185.5,
  "interior": false,
  "revisar": true,
  "fecha": "2026-11-21 14:22",
  "descripcion": "",
  "caminos": [
   {
    "a": "p104"
   },
   {
    "a": "p102"
   },
   {
    "a": "p095"
   }
  ]
 },
 {
  "id": "p104",
  "nombre": "Punto 104",
  "foto": "panoramas/IMG_20261121_142452_00_merged.jpg",
  "lat": 19.5858056,
  "lng": -99.2837778,
  "angulo": 360,
  "norte": null,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-21 14:24",
  "descripcion": "",
  "caminos": [
   {
    "a": "p105"
   },
   {
    "a": "p103"
   },
   {
    "a": "p095"
   },
   {
    "a": "p094"
   }
  ]
 },
 {
  "id": "p105",
  "nombre": "Punto 105",
  "foto": "panoramas/IMG_20261121_142555_00_merged.jpg",
  "lat": 19.5858611,
  "lng": -99.2837778,
  "angulo": 360,
  "norte": 172.3,
  "interior": false,
  "revisar": true,
  "fecha": "2026-11-21 14:25",
  "descripcion": "",
  "caminos": [
   {
    "a": "p104"
   },
   {
    "a": "p106"
   },
   {
    "a": "p095"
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
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-21 14:29",
  "descripcion": "",
  "caminos": [
   {
    "a": "p107"
   },
   {
    "a": "p105"
   }
  ]
 },
 {
  "id": "p107",
  "nombre": "Punto 107",
  "foto": "panoramas/IMG_20261121_143109_00_merged.jpg",
  "lat": 19.5866944,
  "lng": -99.2833333,
  "angulo": 360,
  "norte": null,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-21 14:31",
  "descripcion": "",
  "caminos": [
   {
    "a": "p106"
   },
   {
    "a": "p108"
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
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-21 14:32",
  "descripcion": "",
  "caminos": [
   {
    "a": "p109"
   },
   {
    "a": "p107"
   }
  ]
 },
 {
  "id": "p109",
  "nombre": "Punto 109",
  "foto": "panoramas/IMG_20261121_143349_00_merged.jpg",
  "lat": 19.5870556,
  "lng": -99.2827778,
  "angulo": 360,
  "norte": null,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-21 14:33",
  "descripcion": "",
  "caminos": [
   {
    "a": "p108"
   },
   {
    "a": "p110"
   }
  ]
 },
 {
  "id": "p110",
  "nombre": "Punto 110",
  "foto": "panoramas/IMG_20261121_143611_00_merged.jpg",
  "lat": 19.5875,
  "lng": -99.2821667,
  "angulo": 360,
  "norte": 197.2,
  "interior": false,
  "revisar": true,
  "fecha": "2026-11-21 14:36",
  "descripcion": "",
  "caminos": [
   {
    "a": "p111"
   },
   {
    "a": "p109"
   }
  ]
 },
 {
  "id": "p111",
  "nombre": "Punto 111",
  "foto": "panoramas/IMG_20261121_143704_00_merged.jpg",
  "lat": 19.5876389,
  "lng": -99.2820556,
  "angulo": 360,
  "norte": 160.1,
  "interior": false,
  "revisar": true,
  "fecha": "2026-11-21 14:37",
  "descripcion": "",
  "caminos": [
   {
    "a": "p110"
   },
   {
    "a": "p112"
   }
  ]
 },
 {
  "id": "p112",
  "nombre": "Punto 112",
  "foto": "panoramas/IMG_20261121_143816_00_merged.jpg",
  "lat": 19.588,
  "lng": -99.282,
  "angulo": 360,
  "norte": null,
  "interior": false,
  "revisar": false,
  "fecha": "2026-11-21 14:38",
  "descripcion": "",
  "caminos": [
   {
    "a": "p113"
   },
   {
    "a": "p111"
   }
  ]
 },
 {
  "id": "p113",
  "nombre": "Punto 113",
  "foto": "panoramas/IMG_20261121_144006_00_merged.jpg",
  "lat": 19.5880278,
  "lng": -99.2820278,
  "angulo": 360,
  "norte": 186.1,
  "interior": false,
  "revisar": true,
  "fecha": "2026-11-21 14:40",
  "descripcion": "",
  "caminos": [
   {
    "a": "p112"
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
  "fecha": "2026-11-20 07:32",
  "descripcion": "",
  "caminos": [
   {
    "a": "p115"
   }
  ],
  "interior": true
 },
 {
  "id": "p115",
  "nombre": "Punto 115",
  "foto": "panoramas/IMG_20261120_073318_00_merged.jpg",
  "lat": 19.5849444,
  "lng": -99.2844444,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 07:33",
  "descripcion": "",
  "caminos": [
   {
    "a": "p114"
   },
   {
    "a": "p116"
   }
  ],
  "interior": true
 },
 {
  "id": "p116",
  "nombre": "Punto 116",
  "foto": "panoramas/IMG_20261120_073759_00_merged.jpg",
  "lat": 19.5850278,
  "lng": -99.2843333,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 07:37",
  "descripcion": "",
  "caminos": [
   {
    "a": "p115"
   },
   {
    "a": "p117"
   }
  ],
  "interior": true
 },
 {
  "id": "p117",
  "nombre": "Punto 117",
  "foto": "panoramas/IMG_20261120_073848_00_merged.jpg",
  "lat": 19.585,
  "lng": -99.2843056,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 07:38",
  "descripcion": "",
  "caminos": [
   {
    "a": "p116"
   },
   {
    "a": "p118"
   }
  ],
  "interior": true
 },
 {
  "id": "p118",
  "nombre": "Punto 118",
  "foto": "panoramas/IMG_20261120_073941_00_merged.jpg",
  "lat": 19.5849722,
  "lng": -99.2843333,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 07:39",
  "descripcion": "",
  "caminos": [
   {
    "a": "p117"
   },
   {
    "a": "p119"
   }
  ],
  "interior": true
 },
 {
  "id": "p119",
  "nombre": "Punto 119",
  "foto": "panoramas/IMG_20261120_074039_00_merged.jpg",
  "lat": 19.5849167,
  "lng": -99.2843611,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 07:40",
  "descripcion": "",
  "caminos": [
   {
    "a": "p118"
   },
   {
    "a": "p120"
   }
  ],
  "interior": true
 },
 {
  "id": "p120",
  "nombre": "Punto 120",
  "foto": "panoramas/IMG_20261120_074128_00_merged.jpg",
  "lat": 19.5847778,
  "lng": -99.2844167,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 07:41",
  "descripcion": "",
  "caminos": [
   {
    "a": "p119"
   },
   {
    "a": "p121"
   }
  ],
  "interior": true
 },
 {
  "id": "p121",
  "nombre": "Punto 121",
  "foto": "panoramas/IMG_20261120_074251_00_merged.jpg",
  "lat": 19.5848056,
  "lng": -99.2844167,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 07:42",
  "descripcion": "",
  "caminos": [
   {
    "a": "p120"
   },
   {
    "a": "p122"
   }
  ],
  "interior": true
 },
 {
  "id": "p122",
  "nombre": "Punto 122",
  "foto": "panoramas/IMG_20261120_074345_00_merged.jpg",
  "lat": 19.5849444,
  "lng": -99.2845833,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 07:43",
  "descripcion": "",
  "caminos": [
   {
    "a": "p121"
   },
   {
    "a": "p123"
   }
  ],
  "interior": true
 },
 {
  "id": "p123",
  "nombre": "Punto 123",
  "foto": "panoramas/IMG_20261120_074508_00_merged.jpg",
  "lat": 19.5849167,
  "lng": -99.2846111,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 07:45",
  "descripcion": "",
  "caminos": [
   {
    "a": "p122"
   },
   {
    "a": "p124"
   }
  ],
  "interior": true
 },
 {
  "id": "p124",
  "nombre": "Punto 124",
  "foto": "panoramas/IMG_20261120_074707_00_merged.jpg",
  "lat": 19.5848333,
  "lng": -99.2844444,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 07:47",
  "descripcion": "",
  "caminos": [
   {
    "a": "p123"
   },
   {
    "a": "p125"
   }
  ],
  "interior": true
 },
 {
  "id": "p125",
  "nombre": "Punto 125",
  "foto": "panoramas/IMG_20261120_074819_00_merged.jpg",
  "lat": 19.5848333,
  "lng": -99.2846944,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 07:48",
  "descripcion": "",
  "caminos": [
   {
    "a": "p124"
   },
   {
    "a": "p126"
   }
  ],
  "interior": true
 },
 {
  "id": "p126",
  "nombre": "Punto 126",
  "foto": "panoramas/IMG_20261120_074938_00_merged.jpg",
  "lat": 19.5848056,
  "lng": -99.2846944,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 07:49",
  "descripcion": "",
  "caminos": [
   {
    "a": "p125"
   },
   {
    "a": "p127"
   }
  ],
  "interior": true
 },
 {
  "id": "p127",
  "nombre": "Punto 127",
  "foto": "panoramas/IMG_20261120_075026_00_merged.jpg",
  "lat": 19.58475,
  "lng": -99.2846944,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 07:50",
  "descripcion": "",
  "caminos": [
   {
    "a": "p126"
   },
   {
    "a": "p128"
   }
  ],
  "interior": true
 },
 {
  "id": "p128",
  "nombre": "Punto 128",
  "foto": "panoramas/IMG_20261120_075056_00_merged.jpg",
  "lat": 19.5847222,
  "lng": -99.2846944,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 07:50",
  "descripcion": "",
  "caminos": [
   {
    "a": "p127"
   },
   {
    "a": "p129"
   }
  ],
  "interior": true
 },
 {
  "id": "p129",
  "nombre": "Punto 129",
  "foto": "panoramas/IMG_20261120_075150_00_merged.jpg",
  "lat": 19.5847778,
  "lng": -99.2847222,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 07:51",
  "descripcion": "",
  "caminos": [
   {
    "a": "p128"
   },
   {
    "a": "p130"
   }
  ],
  "interior": true
 },
 {
  "id": "p130",
  "nombre": "Punto 130",
  "foto": "panoramas/IMG_20261120_075421_00_merged.jpg",
  "lat": 19.5848333,
  "lng": -99.2845,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 07:54",
  "descripcion": "",
  "caminos": [
   {
    "a": "p129"
   },
   {
    "a": "p131"
   }
  ],
  "interior": true
 },
 {
  "id": "p131",
  "nombre": "Punto 131",
  "foto": "panoramas/IMG_20261120_075530_00_merged.jpg",
  "lat": 19.5848889,
  "lng": -99.2845833,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 07:55",
  "descripcion": "",
  "caminos": [
   {
    "a": "p130"
   },
   {
    "a": "p132"
   }
  ],
  "interior": true
 },
 {
  "id": "p132",
  "nombre": "Punto 132",
  "foto": "panoramas/IMG_20261120_080020_00_merged.jpg",
  "lat": 19.585,
  "lng": -99.2843611,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:00",
  "descripcion": "",
  "caminos": [
   {
    "a": "p131"
   },
   {
    "a": "p133"
   }
  ],
  "interior": true
 },
 {
  "id": "p133",
  "nombre": "Punto 133",
  "foto": "panoramas/IMG_20261120_080148_00_merged.jpg",
  "lat": 19.585,
  "lng": -99.2844167,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:01",
  "descripcion": "",
  "caminos": [
   {
    "a": "p132"
   },
   {
    "a": "p134"
   }
  ],
  "interior": true
 },
 {
  "id": "p134",
  "nombre": "Punto 134",
  "foto": "panoramas/IMG_20261120_080247_00_merged.jpg",
  "lat": 19.5850556,
  "lng": -99.2843889,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:02",
  "descripcion": "",
  "caminos": [
   {
    "a": "p133"
   },
   {
    "a": "p135"
   }
  ],
  "interior": true
 },
 {
  "id": "p135",
  "nombre": "Punto 135",
  "foto": "panoramas/IMG_20261120_080342_00_merged.jpg",
  "lat": 19.5850278,
  "lng": -99.2845,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:03",
  "descripcion": "",
  "caminos": [
   {
    "a": "p134"
   },
   {
    "a": "p136"
   }
  ],
  "interior": true
 },
 {
  "id": "p136",
  "nombre": "Punto 136",
  "foto": "panoramas/IMG_20261120_080457_00_merged.jpg",
  "lat": 19.5850833,
  "lng": -99.2844167,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:04",
  "descripcion": "",
  "caminos": [
   {
    "a": "p135"
   },
   {
    "a": "p137"
   }
  ],
  "interior": true
 },
 {
  "id": "p137",
  "nombre": "Punto 137",
  "foto": "panoramas/IMG_20261120_080611_00_merged.jpg",
  "lat": 19.5850556,
  "lng": -99.2844444,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:06",
  "descripcion": "",
  "caminos": [
   {
    "a": "p136"
   },
   {
    "a": "p138"
   }
  ],
  "interior": true
 },
 {
  "id": "p138",
  "nombre": "Punto 138",
  "foto": "panoramas/IMG_20261120_080721_00_merged.jpg",
  "lat": 19.585,
  "lng": -99.2845556,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:07",
  "descripcion": "",
  "caminos": [
   {
    "a": "p137"
   },
   {
    "a": "p139"
   }
  ],
  "interior": true
 },
 {
  "id": "p139",
  "nombre": "Punto 139",
  "foto": "panoramas/IMG_20261120_080803_00_merged.jpg",
  "lat": 19.5850278,
  "lng": -99.2846111,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:08",
  "descripcion": "",
  "caminos": [
   {
    "a": "p138"
   },
   {
    "a": "p140"
   }
  ],
  "interior": true
 },
 {
  "id": "p140",
  "nombre": "Punto 140",
  "foto": "panoramas/IMG_20261120_080846_00_merged.jpg",
  "lat": 19.5850278,
  "lng": -99.2846389,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:08",
  "descripcion": "",
  "caminos": [
   {
    "a": "p139"
   },
   {
    "a": "p141"
   }
  ],
  "interior": true
 },
 {
  "id": "p141",
  "nombre": "Punto 141",
  "foto": "panoramas/IMG_20261120_081004_00_merged.jpg",
  "lat": 19.5849444,
  "lng": -99.2845833,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:10",
  "descripcion": "",
  "caminos": [
   {
    "a": "p140"
   },
   {
    "a": "p142"
   }
  ],
  "interior": true
 },
 {
  "id": "p142",
  "nombre": "Punto 142",
  "foto": "panoramas/IMG_20261120_081155_00_merged.jpg",
  "lat": 19.5847778,
  "lng": -99.2844444,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:11",
  "descripcion": "",
  "caminos": [
   {
    "a": "p141"
   },
   {
    "a": "p143"
   }
  ],
  "interior": true
 },
 {
  "id": "p143",
  "nombre": "Punto 143",
  "foto": "panoramas/IMG_20261120_081334_00_merged.jpg",
  "lat": 19.5848056,
  "lng": -99.2843889,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:13",
  "descripcion": "",
  "caminos": [
   {
    "a": "p142"
   },
   {
    "a": "p144"
   }
  ],
  "interior": true
 },
 {
  "id": "p144",
  "nombre": "Punto 144",
  "foto": "panoramas/IMG_20261120_081423_00_merged.jpg",
  "lat": 19.5848889,
  "lng": -99.2843889,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:14",
  "descripcion": "",
  "caminos": [
   {
    "a": "p143"
   },
   {
    "a": "p145"
   }
  ],
  "interior": true
 },
 {
  "id": "p145",
  "nombre": "Punto 145",
  "foto": "panoramas/IMG_20261120_081527_00_merged.jpg",
  "lat": 19.5848333,
  "lng": -99.2843889,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:15",
  "descripcion": "",
  "caminos": [
   {
    "a": "p144"
   },
   {
    "a": "p146"
   }
  ],
  "interior": true
 },
 {
  "id": "p146",
  "nombre": "Punto 146",
  "foto": "panoramas/IMG_20261120_081852_00_merged.jpg",
  "lat": 19.5849444,
  "lng": -99.2843056,
  "angulo": 360,
  "norte": 165.5,
  "fecha": "2026-11-20 08:18",
  "descripcion": "",
  "caminos": [
   {
    "a": "p145"
   },
   {
    "a": "p147"
   },
   {
    "a": "p022"
   }
  ]
 },
 {
  "id": "p147",
  "nombre": "Punto 147",
  "foto": "panoramas/IMG_20261120_082054_00_merged.jpg",
  "lat": 19.5843056,
  "lng": -99.2845833,
  "angulo": 360,
  "norte": 276.8,
  "fecha": "2026-11-20 08:20",
  "descripcion": "",
  "caminos": [
   {
    "a": "p146"
   },
   {
    "a": "p148"
   },
   {
    "a": "p018"
   }
  ],
  "revisar": true
 },
 {
  "id": "p148",
  "nombre": "Punto 148",
  "foto": "panoramas/IMG_20261120_082145_00_merged.jpg",
  "lat": 19.58425,
  "lng": -99.2846389,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:21",
  "descripcion": "",
  "caminos": [
   {
    "a": "p147"
   },
   {
    "a": "p149"
   }
  ],
  "interior": true
 },
 {
  "id": "p149",
  "nombre": "Punto 149",
  "foto": "panoramas/IMG_20261120_082253_00_merged.jpg",
  "lat": 19.5841667,
  "lng": -99.2846667,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:22",
  "descripcion": "",
  "caminos": [
   {
    "a": "p148"
   },
   {
    "a": "p150"
   }
  ],
  "interior": true
 },
 {
  "id": "p150",
  "nombre": "Punto 150",
  "foto": "panoramas/IMG_20261120_082351_00_merged.jpg",
  "lat": 19.5841944,
  "lng": -99.2846111,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:23",
  "descripcion": "",
  "caminos": [
   {
    "a": "p149"
   },
   {
    "a": "p151"
   }
  ],
  "interior": true
 },
 {
  "id": "p151",
  "nombre": "Punto 151",
  "foto": "panoramas/IMG_20261120_082637_00_merged.jpg",
  "lat": 19.584,
  "lng": -99.2845278,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:26",
  "descripcion": "",
  "caminos": [
   {
    "a": "p150"
   },
   {
    "a": "p152"
   }
  ],
  "interior": true
 },
 {
  "id": "p152",
  "nombre": "Punto 152",
  "foto": "panoramas/IMG_20261120_082728_00_merged.jpg",
  "lat": 19.5840278,
  "lng": -99.2845278,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:27",
  "descripcion": "",
  "caminos": [
   {
    "a": "p151"
   },
   {
    "a": "p153"
   }
  ],
  "interior": true
 },
 {
  "id": "p153",
  "nombre": "Punto 153",
  "foto": "panoramas/IMG_20261120_083133_00_merged.jpg",
  "lat": 19.5841944,
  "lng": -99.2847222,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:31",
  "descripcion": "",
  "caminos": [
   {
    "a": "p152"
   },
   {
    "a": "p154"
   }
  ],
  "interior": true
 },
 {
  "id": "p154",
  "nombre": "Punto 154",
  "foto": "panoramas/IMG_20261120_083223_00_merged.jpg",
  "lat": 19.5841944,
  "lng": -99.2846389,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:32",
  "descripcion": "",
  "caminos": [
   {
    "a": "p153"
   },
   {
    "a": "p155"
   }
  ],
  "interior": true
 },
 {
  "id": "p155",
  "nombre": "Punto 155",
  "foto": "panoramas/IMG_20261120_083310_00_merged.jpg",
  "lat": 19.5841389,
  "lng": -99.2847222,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:33",
  "descripcion": "",
  "caminos": [
   {
    "a": "p154"
   },
   {
    "a": "p156"
   }
  ],
  "interior": true
 },
 {
  "id": "p156",
  "nombre": "Punto 156",
  "foto": "panoramas/IMG_20261120_083515_00_merged.jpg",
  "lat": 19.5842778,
  "lng": -99.2844444,
  "angulo": 360,
  "norte": 129.7,
  "fecha": "2026-11-20 08:35",
  "descripcion": "",
  "caminos": [
   {
    "a": "p155"
   },
   {
    "a": "p157"
   },
   {
    "a": "p017"
   }
  ]
 },
 {
  "id": "p157",
  "nombre": "Punto 157",
  "foto": "panoramas/IMG_20261120_083739_00_merged.jpg",
  "lat": 19.5839722,
  "lng": -99.2843333,
  "angulo": 360,
  "norte": 192.6,
  "fecha": "2026-11-20 08:37",
  "descripcion": "",
  "caminos": [
   {
    "a": "p156"
   },
   {
    "a": "p158"
   }
  ]
 },
 {
  "id": "p158",
  "nombre": "Punto 158",
  "foto": "panoramas/IMG_20261120_083906_00_merged.jpg",
  "lat": 19.5837222,
  "lng": -99.2844722,
  "angulo": 360,
  "norte": 173.8,
  "fecha": "2026-11-20 08:39",
  "descripcion": "",
  "caminos": [
   {
    "a": "p157"
   },
   {
    "a": "p159"
   }
  ],
  "revisar": true
 },
 {
  "id": "p159",
  "nombre": "Punto 159",
  "foto": "panoramas/IMG_20261120_084034_00_merged.jpg",
  "lat": 19.5835556,
  "lng": -99.2843056,
  "angulo": 360,
  "norte": 333.0,
  "fecha": "2026-11-20 08:40",
  "descripcion": "",
  "caminos": [
   {
    "a": "p158"
   },
   {
    "a": "p160"
   }
  ]
 },
 {
  "id": "p160",
  "nombre": "Punto 160",
  "foto": "panoramas/IMG_20261120_084220_00_merged.jpg",
  "lat": 19.5833056,
  "lng": -99.2843056,
  "angulo": 360,
  "norte": 149.6,
  "fecha": "2026-11-20 08:42",
  "descripcion": "",
  "caminos": [
   {
    "a": "p159"
   },
   {
    "a": "p161"
   }
  ]
 },
 {
  "id": "p161",
  "nombre": "Punto 161",
  "foto": "panoramas/IMG_20261120_084440_00_merged.jpg",
  "lat": 19.5831389,
  "lng": -99.2837778,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:44",
  "descripcion": "",
  "caminos": [
   {
    "a": "p160"
   },
   {
    "a": "p162"
   }
  ]
 },
 {
  "id": "p162",
  "nombre": "Punto 162",
  "foto": "panoramas/IMG_20261120_084648_00_merged.jpg",
  "lat": 19.5833056,
  "lng": -99.2844167,
  "angulo": 360,
  "norte": 264.9,
  "fecha": "2026-11-20 08:46",
  "descripcion": "",
  "caminos": [
   {
    "a": "p161"
   },
   {
    "a": "p163"
   }
  ],
  "revisar": true
 },
 {
  "id": "p163",
  "nombre": "Punto 163",
  "foto": "panoramas/IMG_20261120_084901_00_merged.jpg",
  "lat": 19.5836111,
  "lng": -99.2846667,
  "angulo": 360,
  "norte": 63.3,
  "fecha": "2026-11-20 08:49",
  "descripcion": "",
  "caminos": [
   {
    "a": "p162"
   },
   {
    "a": "p164"
   }
  ]
 },
 {
  "id": "p164",
  "nombre": "Punto 164",
  "foto": "panoramas/IMG_20261120_085114_00_merged.jpg",
  "lat": 19.5840833,
  "lng": -99.2848333,
  "angulo": 360,
  "norte": 141.4,
  "fecha": "2026-11-20 08:51",
  "descripcion": "",
  "caminos": [
   {
    "a": "p163"
   },
   {
    "a": "p165"
   }
  ]
 },
 {
  "id": "p165",
  "nombre": "Punto 165",
  "foto": "panoramas/IMG_20261120_085312_00_merged.jpg",
  "lat": 19.5847222,
  "lng": -99.2849444,
  "angulo": 360,
  "norte": 0.7,
  "fecha": "2026-11-20 08:53",
  "descripcion": "",
  "caminos": [
   {
    "a": "p164"
   },
   {
    "a": "p166"
   }
  ]
 },
 {
  "id": "p166",
  "nombre": "Punto 166",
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
    "a": "p167"
   }
  ]
 },
 {
  "id": "p167",
  "nombre": "Punto 167",
  "foto": "panoramas/IMG_20261120_085634_00_merged.jpg",
  "lat": 19.5855833,
  "lng": -99.28475,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 08:56",
  "descripcion": "",
  "caminos": [
   {
    "a": "p166"
   }
  ]
 },
 {
  "id": "p168",
  "nombre": "Punto 168",
  "foto": "panoramas/IMG_20261120_110853_00_merged.jpg",
  "lat": 19.5850278,
  "lng": -99.2824167,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 11:08",
  "descripcion": "",
  "caminos": [
   {
    "a": "p169"
   },
   {
    "a": "p041"
   }
  ],
  "interior": true
 },
 {
  "id": "p169",
  "nombre": "Punto 169",
  "foto": "panoramas/IMG_20261120_110949_00_merged.jpg",
  "lat": 19.585,
  "lng": -99.2823611,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 11:09",
  "descripcion": "",
  "caminos": [
   {
    "a": "p168"
   },
   {
    "a": "p170"
   }
  ],
  "interior": true
 },
 {
  "id": "p170",
  "nombre": "Punto 170",
  "foto": "panoramas/IMG_20261120_111054_00_merged.jpg",
  "lat": 19.5850833,
  "lng": -99.2824167,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 11:10",
  "descripcion": "",
  "caminos": [
   {
    "a": "p169"
   },
   {
    "a": "p171"
   }
  ],
  "interior": true
 },
 {
  "id": "p171",
  "nombre": "Punto 171",
  "foto": "panoramas/IMG_20261120_111214_00_merged.jpg",
  "lat": 19.5849722,
  "lng": -99.2823333,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 11:12",
  "descripcion": "",
  "caminos": [
   {
    "a": "p170"
   },
   {
    "a": "p172"
   }
  ],
  "interior": true
 },
 {
  "id": "p172",
  "nombre": "Punto 172",
  "foto": "panoramas/IMG_20261120_111554_00_merged.jpg",
  "lat": 19.5850833,
  "lng": -99.2833611,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 11:15",
  "descripcion": "",
  "caminos": [
   {
    "a": "p171"
   },
   {
    "a": "p173"
   }
  ],
  "interior": true
 },
 {
  "id": "p173",
  "nombre": "Punto 173",
  "foto": "panoramas/IMG_20261120_111728_00_merged.jpg",
  "lat": 19.5849722,
  "lng": -99.2832778,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 11:17",
  "descripcion": "",
  "caminos": [
   {
    "a": "p172"
   },
   {
    "a": "p174"
   }
  ],
  "interior": true
 },
 {
  "id": "p174",
  "nombre": "Punto 174",
  "foto": "panoramas/IMG_20261120_111929_00_merged.jpg",
  "lat": 19.5850278,
  "lng": -99.2833333,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 11:19",
  "descripcion": "",
  "caminos": [
   {
    "a": "p173"
   },
   {
    "a": "p175"
   }
  ],
  "interior": true
 },
 {
  "id": "p175",
  "nombre": "Punto 175",
  "foto": "panoramas/IMG_20261120_112030_00_merged.jpg",
  "lat": 19.5849722,
  "lng": -99.2832778,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 11:20",
  "descripcion": "",
  "caminos": [
   {
    "a": "p174"
   },
   {
    "a": "p176"
   }
  ],
  "interior": true
 },
 {
  "id": "p176",
  "nombre": "Punto 176",
  "foto": "panoramas/IMG_20261120_112118_00_merged.jpg",
  "lat": 19.5849167,
  "lng": -99.2833056,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 11:21",
  "descripcion": "",
  "caminos": [
   {
    "a": "p175"
   },
   {
    "a": "p177"
   }
  ],
  "interior": true
 },
 {
  "id": "p177",
  "nombre": "Punto 177",
  "foto": "panoramas/IMG_20261120_112159_00_merged.jpg",
  "lat": 19.5849444,
  "lng": -99.2833056,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 11:21",
  "descripcion": "",
  "caminos": [
   {
    "a": "p176"
   },
   {
    "a": "p178"
   }
  ],
  "interior": true
 },
 {
  "id": "p178",
  "nombre": "Punto 178",
  "foto": "panoramas/IMG_20261120_112259_00_merged.jpg",
  "lat": 19.5849722,
  "lng": -99.2832778,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 11:22",
  "descripcion": "",
  "caminos": [
   {
    "a": "p177"
   },
   {
    "a": "p179"
   }
  ],
  "interior": true
 },
 {
  "id": "p179",
  "nombre": "Punto 179",
  "foto": "panoramas/IMG_20261120_115357_00_merged.jpg",
  "lat": 19.5848611,
  "lng": -99.2831667,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 11:53",
  "descripcion": "",
  "caminos": [
   {
    "a": "p178"
   },
   {
    "a": "p180"
   }
  ],
  "interior": true
 },
 {
  "id": "p180",
  "nombre": "Punto 180",
  "foto": "panoramas/IMG_20261120_115517_00_merged.jpg",
  "lat": 19.5848611,
  "lng": -99.2831667,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 11:55",
  "descripcion": "",
  "caminos": [
   {
    "a": "p179"
   },
   {
    "a": "p181"
   }
  ],
  "interior": true
 },
 {
  "id": "p181",
  "nombre": "Punto 181",
  "foto": "panoramas/IMG_20261120_115619_00_merged.jpg",
  "lat": 19.5850278,
  "lng": -99.2833611,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 11:56",
  "descripcion": "",
  "caminos": [
   {
    "a": "p180"
   },
   {
    "a": "p182"
   }
  ],
  "interior": true
 },
 {
  "id": "p182",
  "nombre": "Punto 182",
  "foto": "panoramas/IMG_20261120_115707_00_merged.jpg",
  "lat": 19.5849722,
  "lng": -99.2832778,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 11:57",
  "descripcion": "",
  "caminos": [
   {
    "a": "p181"
   }
  ],
  "interior": true
 },
 {
  "id": "p183",
  "nombre": "Punto 183",
  "foto": "panoramas/IMG_20261120_123250_00_merged.jpg",
  "lat": 19.5840556,
  "lng": -99.2846389,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 12:32",
  "descripcion": "",
  "caminos": [
   {
    "a": "p184"
   }
  ],
  "interior": true
 },
 {
  "id": "p184",
  "nombre": "Punto 184",
  "foto": "panoramas/IMG_20261120_123540_00_merged.jpg",
  "lat": 19.5840556,
  "lng": -99.2845556,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 12:35",
  "descripcion": "",
  "caminos": [
   {
    "a": "p183"
   },
   {
    "a": "p185"
   }
  ],
  "interior": true
 },
 {
  "id": "p185",
  "nombre": "Punto 185",
  "foto": "panoramas/IMG_20261120_123739_00_merged.jpg",
  "lat": 19.5841111,
  "lng": -99.2846667,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 12:37",
  "descripcion": "",
  "caminos": [
   {
    "a": "p184"
   },
   {
    "a": "p186"
   }
  ],
  "interior": true
 },
 {
  "id": "p186",
  "nombre": "Punto 186",
  "foto": "panoramas/IMG_20261120_123832_00_merged.jpg",
  "lat": 19.5841944,
  "lng": -99.2846111,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 12:38",
  "descripcion": "",
  "caminos": [
   {
    "a": "p185"
   },
   {
    "a": "p187"
   }
  ],
  "interior": true
 },
 {
  "id": "p187",
  "nombre": "Punto 187",
  "foto": "panoramas/IMG_20261120_124122_00_merged.jpg",
  "lat": 19.5840556,
  "lng": -99.2844167,
  "angulo": 360,
  "norte": 198.1,
  "fecha": "2026-11-20 12:41",
  "descripcion": "",
  "caminos": [
   {
    "a": "p186"
   },
   {
    "a": "p188"
   }
  ]
 },
 {
  "id": "p188",
  "nombre": "Punto 188",
  "foto": "panoramas/IMG_20261120_124249_00_merged.jpg",
  "lat": 19.5840556,
  "lng": -99.2845278,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 12:42",
  "descripcion": "",
  "caminos": [
   {
    "a": "p187"
   },
   {
    "a": "p189"
   }
  ],
  "interior": true
 },
 {
  "id": "p189",
  "nombre": "Punto 189",
  "foto": "panoramas/IMG_20261120_124355_00_merged.jpg",
  "lat": 19.5840556,
  "lng": -99.2845556,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 12:43",
  "descripcion": "",
  "caminos": [
   {
    "a": "p188"
   },
   {
    "a": "p190"
   }
  ],
  "interior": true
 },
 {
  "id": "p190",
  "nombre": "Punto 190",
  "foto": "panoramas/IMG_20261120_124608_00_merged.jpg",
  "lat": 19.5845278,
  "lng": -99.2846944,
  "angulo": 360,
  "norte": 112.8,
  "fecha": "2026-11-20 12:46",
  "descripcion": "",
  "caminos": [
   {
    "a": "p189"
   },
   {
    "a": "p191"
   },
   {
    "a": "p193"
   }
  ]
 },
 {
  "id": "p191",
  "nombre": "Punto 191",
  "foto": "panoramas/IMG_20261120_124725_00_merged.jpg",
  "lat": 19.5845278,
  "lng": -99.2847778,
  "angulo": 360,
  "norte": 112.4,
  "fecha": "2026-11-20 12:47",
  "descripcion": "",
  "caminos": [
   {
    "a": "p190"
   },
   {
    "a": "p192"
   }
  ]
 },
 {
  "id": "p192",
  "nombre": "Punto 192",
  "foto": "panoramas/IMG_20261120_124854_00_merged.jpg",
  "lat": 19.5845556,
  "lng": -99.2846389,
  "angulo": 360,
  "norte": 350.0,
  "fecha": "2026-11-20 12:48",
  "descripcion": "",
  "caminos": [
   {
    "a": "p191"
   },
   {
    "a": "p193"
   },
   {
    "a": "p020"
   }
  ],
  "revisar": true
 },
 {
  "id": "p193",
  "nombre": "Punto 193",
  "foto": "panoramas/IMG_20261120_125006_00_merged.jpg",
  "lat": 19.5845556,
  "lng": -99.2846944,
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
   },
   {
    "a": "p190"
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
  "norte": 294.1,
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
  "norte": 2.1,
  "fecha": "2026-11-20 12:53",
  "descripcion": "",
  "caminos": [
   {
    "a": "p195"
   },
   {
    "a": "p197"
   }
  ],
  "revisar": true
 },
 {
  "id": "p197",
  "nombre": "Punto 197",
  "foto": "panoramas/IMG_20261120_125501_00_merged.jpg",
  "lat": 19.5852222,
  "lng": -99.2845833,
  "angulo": 360,
  "norte": null,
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
  "lat": 19.5854167,
  "lng": -99.2843889,
  "angulo": 360,
  "norte": 104.0,
  "fecha": "2026-11-20 12:56",
  "descripcion": "",
  "caminos": [
   {
    "a": "p197"
   },
   {
    "a": "p199"
   }
  ],
  "revisar": true
 },
 {
  "id": "p199",
  "nombre": "Punto 199",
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
    "a": "p200"
   }
  ]
 },
 {
  "id": "p200",
  "nombre": "Punto 200",
  "foto": "panoramas/IMG_20261120_130325_00_merged.jpg",
  "lat": 19.5848889,
  "lng": -99.2822778,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 13:03",
  "descripcion": "",
  "caminos": [
   {
    "a": "p199"
   },
   {
    "a": "p201"
   }
  ],
  "interior": true
 },
 {
  "id": "p201",
  "nombre": "Punto 201",
  "foto": "panoramas/IMG_20261120_130411_00_merged.jpg",
  "lat": 19.5849167,
  "lng": -99.2823056,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 13:04",
  "descripcion": "",
  "caminos": [
   {
    "a": "p200"
   },
   {
    "a": "p202"
   }
  ],
  "interior": true
 },
 {
  "id": "p202",
  "nombre": "Punto 202",
  "foto": "panoramas/IMG_20261120_130955_00_merged.jpg",
  "lat": 19.5850278,
  "lng": -99.2832778,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 13:09",
  "descripcion": "",
  "caminos": [
   {
    "a": "p201"
   },
   {
    "a": "p203"
   }
  ],
  "interior": true
 },
 {
  "id": "p203",
  "nombre": "Punto 203",
  "foto": "panoramas/IMG_20261120_131507_00_merged.jpg",
  "lat": 19.5850278,
  "lng": -99.2832222,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 13:15",
  "descripcion": "",
  "caminos": [
   {
    "a": "p202"
   },
   {
    "a": "p204"
   }
  ],
  "interior": true
 },
 {
  "id": "p204",
  "nombre": "Punto 204",
  "foto": "panoramas/IMG_20261120_131601_00_merged.jpg",
  "lat": 19.585,
  "lng": -99.2832222,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 13:16",
  "descripcion": "",
  "caminos": [
   {
    "a": "p203"
   },
   {
    "a": "p205"
   }
  ],
  "interior": true
 },
 {
  "id": "p205",
  "nombre": "Punto 205",
  "foto": "panoramas/IMG_20261120_131658_00_merged.jpg",
  "lat": 19.5848889,
  "lng": -99.2832222,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 13:16",
  "descripcion": "",
  "caminos": [
   {
    "a": "p204"
   },
   {
    "a": "p206"
   }
  ],
  "interior": true
 },
 {
  "id": "p206",
  "nombre": "Punto 206",
  "foto": "panoramas/IMG_20261120_131750_00_merged.jpg",
  "lat": 19.5848611,
  "lng": -99.2832222,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 13:17",
  "descripcion": "",
  "caminos": [
   {
    "a": "p205"
   },
   {
    "a": "p207"
   }
  ],
  "interior": true
 },
 {
  "id": "p207",
  "nombre": "Punto 207",
  "foto": "panoramas/IMG_20261120_132214_00_merged.jpg",
  "lat": 19.5852222,
  "lng": -99.2829722,
  "angulo": 360,
  "norte": 24.2,
  "fecha": "2026-11-20 13:22",
  "descripcion": "",
  "caminos": [
   {
    "a": "p206"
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
  "lat": 19.5854167,
  "lng": -99.2830278,
  "angulo": 360,
  "norte": 31.6,
  "fecha": "2026-11-20 13:23",
  "descripcion": "",
  "caminos": [
   {
    "a": "p207"
   },
   {
    "a": "p209"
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
    "a": "p208"
   },
   {
    "a": "p210"
   }
  ]
 },
 {
  "id": "p210",
  "nombre": "Punto 210",
  "foto": "panoramas/IMG_20261120_132654_00_merged.jpg",
  "lat": 19.5855278,
  "lng": -99.283,
  "angulo": 360,
  "norte": 58.6,
  "fecha": "2026-11-20 13:26",
  "descripcion": "",
  "caminos": [
   {
    "a": "p209"
   },
   {
    "a": "p211"
   }
  ]
 },
 {
  "id": "p211",
  "nombre": "Punto 211",
  "foto": "panoramas/IMG_20261120_152225_00_merged.jpg",
  "lat": 19.5855278,
  "lng": -99.2831111,
  "angulo": 360,
  "norte": 58.5,
  "fecha": "2026-11-20 15:22",
  "descripcion": "",
  "caminos": [
   {
    "a": "p210"
   },
   {
    "a": "p212"
   }
  ],
  "revisar": true
 },
 {
  "id": "p212",
  "nombre": "Punto 212",
  "foto": "panoramas/IMG_20261120_152321_00_merged.jpg",
  "lat": 19.5856389,
  "lng": -99.2831389,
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
  "lat": 19.5856111,
  "lng": -99.28325,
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
  "lat": 19.5856944,
  "lng": -99.2831389,
  "angulo": 360,
  "norte": 124.4,
  "fecha": "2026-11-20 15:25",
  "descripcion": "",
  "caminos": [
   {
    "a": "p213"
   },
   {
    "a": "p215"
   }
  ],
  "revisar": true
 },
 {
  "id": "p215",
  "nombre": "Punto 215",
  "foto": "panoramas/IMG_20261120_152632_00_merged.jpg",
  "lat": 19.5858611,
  "lng": -99.2832778,
  "angulo": 360,
  "norte": 291.5,
  "fecha": "2026-11-20 15:26",
  "descripcion": "",
  "caminos": [
   {
    "a": "p214"
   },
   {
    "a": "p216"
   }
  ]
 },
 {
  "id": "p216",
  "nombre": "Punto 216",
  "foto": "panoramas/IMG_20261120_152727_00_merged.jpg",
  "lat": 19.5858889,
  "lng": -99.2833333,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 15:27",
  "descripcion": "",
  "caminos": [
   {
    "a": "p215"
   },
   {
    "a": "p217"
   }
  ],
  "interior": true
 },
 {
  "id": "p217",
  "nombre": "Punto 217",
  "foto": "panoramas/IMG_20261120_152834_00_merged.jpg",
  "lat": 19.586,
  "lng": -99.2833056,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 15:28",
  "descripcion": "",
  "caminos": [
   {
    "a": "p216"
   },
   {
    "a": "p218"
   }
  ],
  "interior": true
 },
 {
  "id": "p218",
  "nombre": "Punto 218",
  "foto": "panoramas/IMG_20261120_153020_00_merged.jpg",
  "lat": 19.5859722,
  "lng": -99.28325,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 15:30",
  "descripcion": "",
  "caminos": [
   {
    "a": "p217"
   },
   {
    "a": "p219"
   }
  ],
  "interior": true
 },
 {
  "id": "p219",
  "nombre": "Punto 219",
  "foto": "panoramas/IMG_20261120_153220_00_merged.jpg",
  "lat": 19.5859167,
  "lng": -99.2833889,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 15:32",
  "descripcion": "",
  "caminos": [
   {
    "a": "p218"
   },
   {
    "a": "p220"
   }
  ],
  "interior": true
 },
 {
  "id": "p220",
  "nombre": "Punto 220",
  "foto": "panoramas/IMG_20261120_153352_00_merged.jpg",
  "lat": 19.5859722,
  "lng": -99.2833611,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 15:33",
  "descripcion": "",
  "caminos": [
   {
    "a": "p219"
   },
   {
    "a": "p221"
   }
  ],
  "interior": true
 },
 {
  "id": "p221",
  "nombre": "Punto 221",
  "foto": "panoramas/IMG_20261120_153610_00_merged.jpg",
  "lat": 19.586,
  "lng": -99.2832778,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 15:36",
  "descripcion": "",
  "caminos": [
   {
    "a": "p220"
   },
   {
    "a": "p222"
   }
  ],
  "interior": true
 },
 {
  "id": "p222",
  "nombre": "Punto 222",
  "foto": "panoramas/IMG_20261120_153719_00_merged.jpg",
  "lat": 19.5859722,
  "lng": -99.28325,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 15:37",
  "descripcion": "",
  "caminos": [
   {
    "a": "p221"
   },
   {
    "a": "p223"
   }
  ],
  "interior": true
 },
 {
  "id": "p223",
  "nombre": "Punto 223",
  "foto": "panoramas/IMG_20261120_153943_00_merged.jpg",
  "lat": 19.5858889,
  "lng": -99.2833889,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 15:39",
  "descripcion": "",
  "caminos": [
   {
    "a": "p222"
   },
   {
    "a": "p224"
   }
  ],
  "interior": true
 },
 {
  "id": "p224",
  "nombre": "Punto 224",
  "foto": "panoramas/IMG_20261120_154115_00_merged.jpg",
  "lat": 19.5859722,
  "lng": -99.2832778,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 15:41",
  "descripcion": "",
  "caminos": [
   {
    "a": "p223"
   },
   {
    "a": "p225"
   }
  ],
  "interior": true
 },
 {
  "id": "p225",
  "nombre": "Punto 225",
  "foto": "panoramas/IMG_20261120_154257_00_merged.jpg",
  "lat": 19.5859444,
  "lng": -99.2833333,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 15:42",
  "descripcion": "",
  "caminos": [
   {
    "a": "p224"
   },
   {
    "a": "p226"
   }
  ],
  "interior": true
 },
 {
  "id": "p226",
  "nombre": "Punto 226",
  "foto": "panoramas/IMG_20261120_154451_00_merged.jpg",
  "lat": 19.5859167,
  "lng": -99.2830833,
  "angulo": 360,
  "norte": 81.6,
  "fecha": "2026-11-20 15:44",
  "descripcion": "",
  "caminos": [
   {
    "a": "p225"
   },
   {
    "a": "p227"
   }
  ]
 },
 {
  "id": "p227",
  "nombre": "Punto 227",
  "foto": "panoramas/IMG_20261120_154551_00_merged.jpg",
  "lat": 19.5859722,
  "lng": -99.2830833,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 15:45",
  "descripcion": "",
  "caminos": [
   {
    "a": "p226"
   },
   {
    "a": "p228"
   }
  ]
 },
 {
  "id": "p228",
  "nombre": "Punto 228",
  "foto": "panoramas/IMG_20261120_154651_00_merged.jpg",
  "lat": 19.5860278,
  "lng": -99.283,
  "angulo": 360,
  "norte": 146.7,
  "fecha": "2026-11-20 15:46",
  "descripcion": "",
  "caminos": [
   {
    "a": "p227"
   },
   {
    "a": "p229"
   }
  ]
 },
 {
  "id": "p229",
  "nombre": "Punto 229",
  "foto": "panoramas/IMG_20261120_154807_00_merged.jpg",
  "lat": 19.5859444,
  "lng": -99.2830556,
  "angulo": 360,
  "norte": 275.6,
  "fecha": "2026-11-20 15:48",
  "descripcion": "",
  "caminos": [
   {
    "a": "p228"
   },
   {
    "a": "p230"
   }
  ]
 },
 {
  "id": "p230",
  "nombre": "Punto 230",
  "foto": "panoramas/IMG_20261120_155025_00_merged.jpg",
  "lat": 19.5855833,
  "lng": -99.2835833,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 15:50",
  "descripcion": "",
  "caminos": [
   {
    "a": "p229"
   },
   {
    "a": "p231"
   },
   {
    "a": "p233"
   },
   {
    "a": "p234"
   }
  ]
 },
 {
  "id": "p231",
  "nombre": "Punto 231",
  "foto": "panoramas/IMG_20261120_155213_00_merged.jpg",
  "lat": 19.5856944,
  "lng": -99.2833889,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 15:52",
  "descripcion": "",
  "caminos": [
   {
    "a": "p230"
   },
   {
    "a": "p232"
   }
  ]
 },
 {
  "id": "p232",
  "nombre": "Punto 232",
  "foto": "panoramas/IMG_20261120_155335_00_merged.jpg",
  "lat": 19.5856111,
  "lng": -99.2835,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 15:53",
  "descripcion": "",
  "caminos": [
   {
    "a": "p231"
   },
   {
    "a": "p233"
   }
  ]
 },
 {
  "id": "p233",
  "nombre": "Punto 233",
  "foto": "panoramas/IMG_20261120_155418_00_merged.jpg",
  "lat": 19.5855278,
  "lng": -99.2835556,
  "angulo": 360,
  "norte": 345.2,
  "fecha": "2026-11-20 15:54",
  "descripcion": "",
  "caminos": [
   {
    "a": "p232"
   },
   {
    "a": "p234"
   },
   {
    "a": "p230"
   },
   {
    "a": "p028"
   }
  ]
 },
 {
  "id": "p234",
  "nombre": "Punto 234",
  "foto": "panoramas/IMG_20261120_155542_00_merged.jpg",
  "lat": 19.5855556,
  "lng": -99.2836667,
  "angulo": 360,
  "norte": 21.7,
  "fecha": "2026-11-20 15:55",
  "descripcion": "",
  "caminos": [
   {
    "a": "p233"
   },
   {
    "a": "p235"
   },
   {
    "a": "p230"
   }
  ]
 },
 {
  "id": "p235",
  "nombre": "Punto 235",
  "foto": "panoramas/IMG_20261120_155647_00_merged.jpg",
  "lat": 19.5854167,
  "lng": -99.2838889,
  "angulo": 360,
  "norte": 23.5,
  "fecha": "2026-11-20 15:56",
  "descripcion": "",
  "caminos": [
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
  "lat": 19.5853611,
  "lng": -99.2836944,
  "angulo": 360,
  "norte": 24.6,
  "fecha": "2026-11-20 15:57",
  "descripcion": "",
  "caminos": [
   {
    "a": "p235"
   },
   {
    "a": "p237"
   },
   {
    "a": "p027"
   }
  ]
 },
 {
  "id": "p237",
  "nombre": "Punto 237",
  "foto": "panoramas/IMG_20261120_155903_00_merged.jpg",
  "lat": 19.5854444,
  "lng": -99.2838611,
  "angulo": 360,
  "norte": 181.3,
  "fecha": "2026-11-20 15:59",
  "descripcion": "",
  "caminos": [
   {
    "a": "p236"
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
  "lat": 19.5853056,
  "lng": -99.2838056,
  "angulo": 360,
  "norte": 105.4,
  "fecha": "2026-11-20 16:00",
  "descripcion": "",
  "caminos": [
   {
    "a": "p237"
   },
   {
    "a": "p239"
   }
  ]
 },
 {
  "id": "p239",
  "nombre": "Punto 239",
  "foto": "panoramas/IMG_20261120_160115_00_merged.jpg",
  "lat": 19.5853333,
  "lng": -99.2841667,
  "angulo": 360,
  "norte": 337.9,
  "fecha": "2026-11-20 16:01",
  "descripcion": "",
  "caminos": [
   {
    "a": "p238"
   },
   {
    "a": "p240"
   }
  ]
 },
 {
  "id": "p240",
  "nombre": "Punto 240",
  "foto": "panoramas/IMG_20261120_160230_00_merged.jpg",
  "lat": 19.5853333,
  "lng": -99.2842778,
  "angulo": 360,
  "norte": 356.7,
  "fecha": "2026-11-20 16:02",
  "descripcion": "",
  "caminos": [
   {
    "a": "p239"
   },
   {
    "a": "p241"
   }
  ],
  "revisar": true
 },
 {
  "id": "p241",
  "nombre": "Punto 241",
  "foto": "panoramas/IMG_20261120_160427_00_merged.jpg",
  "lat": 19.5855,
  "lng": -99.284,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 16:04",
  "descripcion": "",
  "caminos": [
   {
    "a": "p240"
   },
   {
    "a": "p242"
   }
  ]
 },
 {
  "id": "p242",
  "nombre": "Punto 242",
  "foto": "panoramas/IMG_20261120_160543_00_merged.jpg",
  "lat": 19.5856389,
  "lng": -99.2840556,
  "angulo": 360,
  "norte": 302.6,
  "fecha": "2026-11-20 16:05",
  "descripcion": "",
  "caminos": [
   {
    "a": "p241"
   },
   {
    "a": "p243"
   }
  ],
  "revisar": true
 },
 {
  "id": "p243",
  "nombre": "Punto 243",
  "foto": "panoramas/IMG_20261120_160714_00_merged.jpg",
  "lat": 19.5855556,
  "lng": -99.284,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 16:07",
  "descripcion": "",
  "caminos": [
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
  "nombre": "Punto 244",
  "foto": "panoramas/IMG_20261120_160844_00_merged.jpg",
  "lat": 19.5857222,
  "lng": -99.2841389,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 16:08",
  "descripcion": "",
  "caminos": [
   {
    "a": "p243"
   },
   {
    "a": "p245"
   }
  ],
  "interior": true
 },
 {
  "id": "p245",
  "nombre": "Punto 245",
  "foto": "panoramas/IMG_20261120_161025_00_merged.jpg",
  "lat": 19.58575,
  "lng": -99.2841944,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 16:10",
  "descripcion": "",
  "caminos": [
   {
    "a": "p244"
   },
   {
    "a": "p246"
   }
  ],
  "interior": true
 },
 {
  "id": "p246",
  "nombre": "Punto 246",
  "foto": "panoramas/IMG_20261120_161251_00_merged.jpg",
  "lat": 19.5857222,
  "lng": -99.2841944,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 16:12",
  "descripcion": "",
  "caminos": [
   {
    "a": "p245"
   },
   {
    "a": "p247"
   }
  ],
  "interior": true
 },
 {
  "id": "p247",
  "nombre": "Punto 247",
  "foto": "panoramas/IMG_20261120_161622_00_merged.jpg",
  "lat": 19.5857222,
  "lng": -99.2843056,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 16:16",
  "descripcion": "",
  "caminos": [
   {
    "a": "p246"
   },
   {
    "a": "p248"
   }
  ],
  "interior": true
 },
 {
  "id": "p248",
  "nombre": "Punto 248",
  "foto": "panoramas/IMG_20261120_161720_00_merged.jpg",
  "lat": 19.5857222,
  "lng": -99.2843056,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 16:17",
  "descripcion": "",
  "caminos": [
   {
    "a": "p247"
   },
   {
    "a": "p249"
   }
  ],
  "interior": true
 },
 {
  "id": "p249",
  "nombre": "Punto 249",
  "foto": "panoramas/IMG_20261120_161929_00_merged.jpg",
  "lat": 19.5856667,
  "lng": -99.2842778,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 16:19",
  "descripcion": "",
  "caminos": [
   {
    "a": "p248"
   },
   {
    "a": "p250"
   }
  ],
  "interior": true
 },
 {
  "id": "p250",
  "nombre": "Punto 250",
  "foto": "panoramas/IMG_20261120_162036_00_merged.jpg",
  "lat": 19.5856389,
  "lng": -99.2843333,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 16:20",
  "descripcion": "",
  "caminos": [
   {
    "a": "p249"
   },
   {
    "a": "p251"
   }
  ],
  "interior": true
 },
 {
  "id": "p251",
  "nombre": "Punto 251",
  "foto": "panoramas/IMG_20261120_162304_00_merged.jpg",
  "lat": 19.5858056,
  "lng": -99.2840833,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 16:23",
  "descripcion": "",
  "caminos": [
   {
    "a": "p250"
   },
   {
    "a": "p252"
   }
  ],
  "interior": true
 },
 {
  "id": "p252",
  "nombre": "Punto 252",
  "foto": "panoramas/IMG_20261120_162408_00_merged.jpg",
  "lat": 19.5858056,
  "lng": -99.2840833,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 16:24",
  "descripcion": "",
  "caminos": [
   {
    "a": "p251"
   },
   {
    "a": "p253"
   }
  ],
  "interior": true
 },
 {
  "id": "p253",
  "nombre": "Punto 253",
  "foto": "panoramas/IMG_20261120_162546_00_merged.jpg",
  "lat": 19.5858056,
  "lng": -99.2841667,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 16:25",
  "descripcion": "",
  "caminos": [
   {
    "a": "p252"
   },
   {
    "a": "p254"
   }
  ],
  "interior": true
 },
 {
  "id": "p254",
  "nombre": "Punto 254",
  "foto": "panoramas/IMG_20261120_162710_00_merged.jpg",
  "lat": 19.5858056,
  "lng": -99.2841111,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 16:27",
  "descripcion": "",
  "caminos": [
   {
    "a": "p253"
   },
   {
    "a": "p255"
   }
  ],
  "interior": true
 },
 {
  "id": "p255",
  "nombre": "Punto 255",
  "foto": "panoramas/IMG_20261120_162822_00_merged.jpg",
  "lat": 19.5858056,
  "lng": -99.2841111,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 16:28",
  "descripcion": "",
  "caminos": [
   {
    "a": "p254"
   },
   {
    "a": "p256"
   }
  ],
  "interior": true
 },
 {
  "id": "p256",
  "nombre": "Punto 256",
  "foto": "panoramas/IMG_20261120_162921_00_merged.jpg",
  "lat": 19.5857778,
  "lng": -99.2841111,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 16:29",
  "descripcion": "",
  "caminos": [
   {
    "a": "p255"
   },
   {
    "a": "p257"
   }
  ],
  "interior": true
 },
 {
  "id": "p257",
  "nombre": "Punto 257",
  "foto": "panoramas/IMG_20261120_163058_00_merged.jpg",
  "lat": 19.5858333,
  "lng": -99.2840278,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 16:30",
  "descripcion": "",
  "caminos": [
   {
    "a": "p256"
   },
   {
    "a": "p258"
   }
  ],
  "interior": true
 },
 {
  "id": "p258",
  "nombre": "Punto 258",
  "foto": "panoramas/IMG_20261120_163206_00_merged.jpg",
  "lat": 19.5857778,
  "lng": -99.2842222,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 16:32",
  "descripcion": "",
  "caminos": [
   {
    "a": "p257"
   },
   {
    "a": "p259"
   }
  ],
  "interior": true
 },
 {
  "id": "p259",
  "nombre": "Punto 259",
  "foto": "panoramas/IMG_20261120_163315_00_merged.jpg",
  "lat": 19.5856944,
  "lng": -99.2842222,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 16:33",
  "descripcion": "",
  "caminos": [
   {
    "a": "p258"
   },
   {
    "a": "p260"
   }
  ],
  "interior": true
 },
 {
  "id": "p260",
  "nombre": "Punto 260",
  "foto": "panoramas/IMG_20261120_163437_00_merged.jpg",
  "lat": 19.5857222,
  "lng": -99.28425,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 16:34",
  "descripcion": "",
  "caminos": [
   {
    "a": "p259"
   },
   {
    "a": "p261"
   }
  ],
  "interior": true
 },
 {
  "id": "p261",
  "nombre": "Punto 261",
  "foto": "panoramas/IMG_20261120_163748_00_merged.jpg",
  "lat": 19.5856667,
  "lng": -99.2839444,
  "angulo": 360,
  "norte": null,
  "fecha": "2026-11-20 16:37",
  "descripcion": "",
  "caminos": [
   {
    "a": "p260"
   },
   {
    "a": "p096"
   }
  ]
 }
];

const PROFESORES = [];
