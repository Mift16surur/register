export type RujukanItem = {
  id: number;
  kode: string;
  nama: string;
  noTelp: string;
  marketingArea: string;
  kabupaten: string;
  kecamatan: string;
  koordinat: string;
  alamat: string;
  status: string;
};

export const dummyData: RujukanItem[] = [
  {
    id: 1,
    kode: "RS-001",
    nama: "RS Pusat Angkatan Darat",
    noTelp: "021-5550001",
    marketingArea: "Area I",
    kabupaten: "Jakarta Pusat",
    kecamatan: "Gambir",
    koordinat: "-6.1751, 106.8272",
    alamat: "Jl. Abdul Rachman Saleh No.24, Jakarta Pusat",
    status: "Aktif",
  },
  {
    id: 2,
    kode: "PKM-02",
    nama: "Puskesmas Menteng",
    noTelp: "021-3153555",
    marketingArea: "Area I",
    kabupaten: "Jakarta Pusat",
    kecamatan: "Menteng",
    koordinat: "-6.1944, 106.8229",
    alamat: "Jl. Johar No.7, Menteng, Jakarta Pusat",
    status: "Aktif",
  },
];
