export interface DiklatEntity {
  id: string;
  idPegawai: string;
  namaPelatihan: string;
  tempatPelatihan: string | null;
  tanggalAwalPelatihan: Date | null;
  tanggalAkhirPelatihan: Date | null;
  penyelenggaraPelatihan: string | null;
  fileSertifikat: string | null;
}

export interface DiklatCreateDTO {
  idPegawai: string;
  namaPelatihan: string;
  tempatPelatihan?: string;
  tanggalAwalPelatihan?: string;
  tanggalAkhirPelatihan?: string;
  penyelenggaraPelatihan?: string;
  fileSertifikat?: string;
}

export interface DiklatUpdateDTO {
  idPegawai?: string;
  namaPelatihan?: string;
  tempatPelatihan?: string;
  tanggalAwalPelatihan?: string;
  tanggalAkhirPelatihan?: string;
  penyelenggaraPelatihan?: string;
  fileSertifikat?: string;
}
