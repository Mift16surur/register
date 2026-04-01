"use client";

import React, { useState, useCallback,useEffect } from "react";
import { CheckCircle2, MapPin, Map, AlertCircle, Search } from "lucide-react";
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api';



// --- Contoh Data JSON dari Anda ---
const sebaranData = [
  {
    id: 1,
    nama: "Puskesmas Banyumas",
    alamat: "Jl. Banyumas No. 1",
    noTelp: "0281-123456",
    kecamatan: "Banyumas",
    kota: "Banyumas",
    provinsi: "Jawa Tengah",
    longitude: 109.2417,
    latitude: -7.3344,
    status: "Aktif",
    jumlahPasien: 12
  },
  {
    id: 2,
    nama: "Klinik Sehat Purwokerto",
    alamat: "Jl. Jend. Sudirman",
    noTelp: "0281-654321",
    kecamatan: "Purwokerto Selatan",
    kota: "Banyumas",
    provinsi: "Jawa Tengah",
    longitude: 109.2300,
    latitude: -7.4244,
    status: "Aktif",
    jumlahPasien: 8
  }
];

const containerStyle = {
  width: "100%",
  height: "450px",
};

// Titik tengah peta (Banyumas)
const center = {
  lat: -7.3344,
  lng: 109.2417,
};

export default function TabPasienRujukan() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const [pasienData, setPasienData] = useState([
    {
      id: 1,
      nama: "Budi Santoso",
      nik: "3201018899001122",
      instansi: "Puskesmas Cibinong",
      waktu: "24/10/2023 08:30",
      status: "Belum Verifikasi",
      idKunjungan: "",
    },
    {
      id: 2,
      nama: "Siti Aminah",
      nik: "3201021122334455",
      instansi: "Klinik Sehat Utama",
      waktu: "24/10/2023 09:15",
      status: "Terverifikasi",
      idKunjungan: "REG-231024-001",
    },
    {
      id: 3,
      nama: "Ahmad Dahlan",
      nik: "3201035566778899",
      instansi: "RSUD Kabupaten",
      waktu: "24/10/2023 10:00",
      status: "Belum Verifikasi",
      idKunjungan: "",
    },
    {
      id: 4,
      nama: "Dewi Rahayu",
      nik: "3201044455667788",
      instansi: "Puskesmas Menteng",
      waktu: "24/10/2023 10:45",
      status: "Terverifikasi",
      idKunjungan: "REG-231024-002",
    },
    {
      id: 5,
      nama: "Rizky Firmansyah",
      nik: "3201053344556677",
      instansi: "Klinik Pratama Sehat",
      waktu: "24/10/2023 11:00",
      status: "Belum Verifikasi",
      idKunjungan: "",
    },
    {
      id: 6,
      nama: "Nur Halimah",
      nik: "3201062233445566",
      instansi: "RS Puri Husada",
      waktu: "24/10/2023 11:30",
      status: "Belum Verifikasi",
      idKunjungan: "",
    },
    {
      id: 7,
      nama: "Hendra Kusuma",
      nik: "3201071122334455",
      instansi: "Puskesmas Tanah Abang",
      waktu: "24/10/2023 12:00",
      status: "Terverifikasi",
      idKunjungan: "REG-231024-003",
    },
    {
      id: 8,
      nama: "Fitri Handayani",
      nik: "3201080011223344",
      instansi: "Klinik Medika Jaya",
      waktu: "24/10/2023 12:30",
      status: "Belum Verifikasi",
      idKunjungan: "",
    },
    {
      id: 9,
      nama: "Agus Priyanto",
      nik: "3201099900112233",
      instansi: "RSUD Koja",
      waktu: "24/10/2023 13:00",
      status: "Belum Verifikasi",
      idKunjungan: "",
    },
    {
      id: 10,
      nama: "Melati Suci",
      nik: "3201108899001122",
      instansi: "Puskesmas Gambir",
      waktu: "24/10/2023 13:30",
      status: "Terverifikasi",
      idKunjungan: "REG-231024-004",
    },
    {
      id: 11,
      nama: "Doni Setiawan",
      nik: "3201117788990011",
      instansi: "Klinik Bunda Sehat",
      waktu: "24/10/2023 14:00",
      status: "Belum Verifikasi",
      idKunjungan: "",
    },
    {
      id: 12,
      nama: "Yanti Permatasari",
      nik: "3201126677889900",
      instansi: "RS Hermina Depok",
      waktu: "24/10/2023 14:30",
      status: "Belum Verifikasi",
      idKunjungan: "",
    },
  ]);
  const filteredPasien = pasienData.filter(
    (p) =>
      p.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.instansi.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.nik.includes(searchTerm),
  );

  const totalPages = Math.ceil(filteredPasien.length / itemsPerPage);

  const paginatedPasien = filteredPasien.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  // Reset ke halaman 1 saat search berubah
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);


  const handleIdKunjunganChange = (id: number, value: string) => {
    setPasienData(pasienData.map(p => p.id === id ? { ...p, idKunjungan: value } : p));
  };

  const handleVerify = (id: number) => {
    setPasienData(pasienData.map(p => {
      if (p.id === id && p.idKunjungan.trim() !== "") {
        return { ...p, status: "Terverifikasi" };
      }
      return p;
    }));
  };
  const [selectedPlace, setSelectedPlace] = useState<any>(null);

  // Load Google Maps API
  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "", 
  });

  const [map, setMap] = React.useState(null);

  const onLoad = useCallback(function callback(mapInstance: any) {
    setMap(mapInstance);
  }, []);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 space-y-8">
      {/* SECTION 1: Verifikasi Pasien */}
      <div>
        <div className="mb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-indigo-500" />
              Verifikasi Pasien Rujukan
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Daftar pasien yang dirujuk dari instansi luar. Masukkan ID
              Kunjungan untuk verifikasi.
            </p>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari pasien / instansi..."
              className="pl-9 pr-4 py-2 w-full md:w-64 bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-xl shadow-sm overflow-x-auto">
          <table className="w-full text-left whitespace-nowrap min-w-max">
            <thead className="bg-slate-50 dark:bg-gray-800/50 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider border-b border-slate-200 dark:border-gray-800">
              <tr>
                <th className="px-5 py-4">Nama Pasien / NIK</th>
                <th className="px-5 py-4">Instansi Perujuk</th>
                <th className="px-5 py-4">Waktu Rujukan</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-center">
                  ID Kunjungan & Verifikasi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-gray-800/50">
              {filteredPasien.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-10 text-center text-sm text-slate-400"
                  >
                    Tidak ada pasien ditemukan untuk "
                    <span className="font-medium">{searchTerm}</span>"
                  </td>
                </tr>
              ) : (
                paginatedPasien.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-slate-50/80 dark:hover:bg-gray-800/20 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <p className="font-bold text-slate-900 dark:text-white">
                        {row.nama}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                        {row.nik}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-sm font-semibold text-slate-700 dark:text-slate-200">
                      {row.instansi}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">
                      {row.waktu}
                    </td>
                    <td className="px-5 py-4">
                      {row.status === "Terverifikasi" ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Terverifikasi
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">
                          <AlertCircle className="w-3.5 h-3.5" />
                          Belum Verifikasi
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <input
                          type="text"
                          value={row.idKunjungan}
                          onChange={(e) =>
                            handleIdKunjunganChange(row.id, e.target.value)
                          }
                          placeholder="Ketikan ID Kunjungan..."
                          disabled={row.status === "Terverifikasi"}
                          className="px-3 py-1.5 w-48 text-sm bg-white dark:bg-gray-900 border border-slate-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50 disabled:bg-slate-50 dark:disabled:bg-gray-800"
                        />
                        <button
                          onClick={() => handleVerify(row.id)}
                          disabled={
                            row.status === "Terverifikasi" ||
                            row.idKunjungan.trim() === ""
                          }
                          className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-gray-700 text-white text-sm font-semibold rounded-md transition-colors"
                        >
                          Verifikasi
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100 dark:border-gray-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Menampilkan{" "}
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                {(currentPage - 1) * itemsPerPage + 1}–
                {Math.min(currentPage * itemsPerPage, filteredPasien.length)}
              </span>{" "}
              dari{" "}
              <span className="font-semibold">{filteredPasien.length}</span>{" "}
              pasien
            </p>

            <div className="flex items-center gap-1">
              {/* Tombol Prev */}
              <button
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                disabled={currentPage === 1}
                className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-gray-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                ← Prev
              </button>

              {/* Nomor halaman */}
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(
                  (page) =>
                    page === 1 ||
                    page === totalPages ||
                    Math.abs(page - currentPage) <= 1,
                )
                .reduce<(number | "...")[]>((acc, page, idx, arr) => {
                  if (idx > 0 && page - (arr[idx - 1] as number) > 1)
                    acc.push("...");
                  acc.push(page);
                  return acc;
                }, [])
                .map((page, idx) =>
                  page === "..." ? (
                    <span
                      key={`ellipsis-${idx}`}
                      className="px-2 text-slate-400 text-xs"
                    >
                      ...
                    </span>
                  ) : (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page as number)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                        page === currentPage
                          ? "bg-indigo-600 text-white border border-indigo-600"
                          : "border border-slate-200 dark:border-gray-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-gray-800"
                      }`}
                    >
                      {page}
                    </button>
                  ),
                )}

              {/* Tombol Next */}
              <button
                onClick={() =>
                  setCurrentPage((p) => Math.min(p + 1, totalPages))
                }
                disabled={currentPage === totalPages}
                className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-gray-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Next →
              </button>
            </div>
          </div>
        )}
      </div>

      {/* SECTION 2: Sebaran Asal Perujuk */}
      <div className="pt-4 border-t border-slate-200 dark:border-gray-800">
        <div className="mb-4 flex justify-between items-end">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Map className="w-5 h-5 text-indigo-500" />
              Sebaran Real-time Perujuk
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Peta navigasi asal instansi perujuk berdasarkan koordinat
              geofencing.
            </p>
          </div>
          <div className="hidden md:block">
            <span className="text-xs font-medium px-3 py-1 bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400 rounded-full">
              Total {sebaranData.length} Titik Terdeteksi
            </span>
          </div>
        </div>

        <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-gray-700 shadow-lg bg-slate-100 dark:bg-slate-800">
          {isLoaded ? (
            <GoogleMap
              mapContainerStyle={containerStyle}
              center={center}
              zoom={12}
              onLoad={onLoad}
              options={{
                // Styling Peta agar terlihat lebih modern/dark mode jika perlu
                disableDefaultUI: false,
                clickableIcons: true,
                scrollwheel: true,
              }}
            >
              {sebaranData.map((place) => (
                <Marker
                  key={place.id}
                  position={{ lat: place.latitude, lng: place.longitude }}
                  onClick={() => setSelectedPlace(place)}
                  // Anda bisa kustomisasi icon marker di sini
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
                  <div className="p-2 min-w-[200px]">
                    <h4 className="font-bold text-slate-900">
                      {selectedPlace.nama}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1">
                      {selectedPlace.alamat}
                    </p>
                    <div className="mt-2 flex items-center justify-between border-t pt-2">
                      <span className="text-[10px] font-bold text-indigo-600 uppercase">
                        Pasien: {selectedPlace.jumlahPasien}
                      </span>
                      <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded">
                        {selectedPlace.status}
                      </span>
                    </div>
                  </div>
                </InfoWindow>
              )}
            </GoogleMap>
          ) : (
            <div className="w-full h-[450px] flex items-center justify-center">
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-sm text-slate-500">Memuat Peta...</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
