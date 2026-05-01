"use client";

import React, { useState } from "react";
import { FileBarChart, Map } from "lucide-react";
import {
  GoogleMap,
  useJsApiLoader,
  Marker,
  InfoWindow,
} from "@react-google-maps/api";

interface Place {
  id: number;
  nama: string;
  alamat: string;
  noTelp: string;
  longitude: number;
  latitude: number;
  status: string;
  jumlahPasien: number;
}

const sebaranData: Place[] = [
  {
    id: 1,
    nama: "Puskesmas Banyumas",
    alamat: "Jl. Banyumas No. 1",
    noTelp: "0281-123456",
    longitude: 109.2417,
    latitude: -7.3344,
    status: "Aktif",
    jumlahPasien: 12,
  },
  {
    id: 2,
    nama: "Klinik Sehat Purwokerto",
    alamat: "Jl. Jend. Sudirman",
    noTelp: "0281-654321",
    longitude: 109.23,
    latitude: -7.4244,
    status: "Aktif",
    jumlahPasien: 8,
  },
];

const containerStyle = { width: "100%", height: "500px" };
const center = { lat: -7.3344, lng: 109.2417 };

export default function TabLaporan() {
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
  });

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 space-y-8">
      {/* SECTION 1: Laporan Info */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 border border-slate-100 dark:border-gray-800 shadow-sm">
        <h2 className="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tight flex items-center gap-2 mb-4">
          <FileBarChart className="w-5 h-5 text-indigo-500" />
          Statistik & Laporan
        </h2>
        <div className="h-40 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 bg-slate-50/50">
          <FileBarChart className="w-10 h-10 mb-2 opacity-20" />
          Detail Laporan akan muncul di sini
        </div>
      </div>

      {/* SECTION 2: Peta Sebaran */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 border border-slate-100 dark:border-gray-800 shadow-sm">
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tight flex items-center gap-2">
              <Map className="w-5 h-5 text-indigo-500" />
              Sebaran Real-Time Perujuk
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Visualisasi asal instansi rujukan berdasarkan koordinat geografis.
            </p>
          </div>
          <div className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-2xl text-xs font-bold ring-1 ring-indigo-100">
            Total {sebaranData.length} Titik Terdeteksi
          </div>
        </div>

        <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 shadow-inner bg-slate-50">
          {isLoaded ? (
            <GoogleMap
              mapContainerStyle={containerStyle}
              center={center}
              zoom={12}
              options={{
                styles: mapStyles, // Optional: You could add custom styles here
                disableDefaultUI: false,
                zoomControl: true,
              }}
            >
              {sebaranData.map((place) => (
                <Marker
                  key={place.id}
                  position={{ lat: place.latitude, lng: place.longitude }}
                  onClick={() => setSelectedPlace(place)}
                  icon={
                    place.jumlahPasien > 10
                      ? "http://maps.google.com/mapfiles/ms/icons/red-dot.png"
                      : "http://maps.google.com/mapfiles/ms/icons/blue-dot.png"
                  }
                />
              ))}

              {selectedPlace && (
                <InfoWindow
                  position={{
                    lat: selectedPlace.latitude,
                    lng: selectedPlace.longitude,
                  }}
                  onCloseClick={() => setSelectedPlace(null)}
                >
                  <div className="p-3 min-w-[220px]">
                    <h4 className="font-black text-slate-800 dark:text-white text-sm uppercase mb-1">
                      {selectedPlace.nama}
                    </h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed mb-3">
                      {selectedPlace.alamat}
                    </p>
                    <div className="flex items-center justify-between border-t border-slate-100 dark:border-gray-800 pt-2.5">
                      <div className="flex flex-col">
                        <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">
                          Pasien
                        </span>
                        <span className="text-xs font-black text-indigo-600">
                          {selectedPlace.jumlahPasien}
                        </span>
                      </div>
                      <span
                        className={`text-[9px] font-black px-2 py-1 rounded-lg ${
                          selectedPlace.status === "Aktif"
                            ? "bg-green-100 text-green-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {selectedPlace.status}
                      </span>
                    </div>
                  </div>
                </InfoWindow>
              )}
            </GoogleMap>
          ) : (
            <div className="w-full h-[500px] flex items-center justify-center">
              <div className="flex flex-col items-center gap-3">
                <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-sm font-bold text-slate-400 animate-pulse">
                  Menyiapkan Peta Geografis...
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const mapStyles = [
  {
    featureType: "administrative",
    elementType: "geometry",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "poi",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "road",
    elementType: "labels.icon",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "transit",
    stylers: [{ visibility: "off" }],
  },
];
