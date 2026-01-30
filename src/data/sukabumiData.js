// src/data/sukabumiData.js

export const mapCenter = [-6.9216, 106.9264]; // Koordinat Pusat Kota Sukabumi

export const demoPoints = [
  {
    id: 1,
    name: "Alun-Alun Kota Sukabumi",
    lat: -6.9216,
    lng: 106.9264,
    status: "CRITICAL", // Merah
    radius: 150,
    desc: "Massa berkumpul di titik nol kilometer.",
  },
  {
    id: 2,
    name: "Gedung DPRD Kota Sukabumi",
    lat: -6.918,
    lng: 106.93,
    status: "WARNING", // Kuning/Siaga
    radius: 150,
    desc: "Persiapan aksi longmarch.",
  },
];

// Data Dummy Jalur Tikus (Polyline Coordinates)
export const alternativeRoutes = [
  // Rute 1: Lingkar Selatan (Menghindari Alun-alun)
  [
    [-6.925, 106.92], // Titik Awal
    [-6.928, 106.925],
    [-6.929, 106.93],
    [-6.928, 106.935], // Titik Akhir (Aman)
  ],
  // Rute 2: Jalan Belakang DPRD
  [
    [-6.915, 106.928],
    [-6.916, 106.932],
    [-6.919, 106.935],
  ],
];
