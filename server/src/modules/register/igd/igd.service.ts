import prisma from '../../../core/prisma';
import * as igdRepository from './igd.repository';
import { RegisterIgdCreateDTO, RegisterIgdQueryRequest, RegisterIgdResponse } from './igd.interface';
import { PaginationQuery } from '../../../shared/interfaces/pagination.interface';
import { Prisma } from '@prisma/client';
import * as xlsx from 'xlsx';

export const getAllIgd = async (query: RegisterIgdQueryRequest): Promise<RegisterIgdResponse> => {
  const result = await igdRepository.findMany(query as PaginationQuery);
  
  // Extract idKunjungan and fetch matching Rujukan records
  const idKunjungans = result.data.map(item => item.idKunjungan).filter(id => !!id) as string[];
  const rujukanList = await prisma.rujukan.findMany({
    where: { idKunjungan: { in: idKunjungans } }
  });

  // Create a map for quick lookup
  const rujukanMap = new Map();
  rujukanList.forEach(r => rujukanMap.set(r.idKunjungan, r));

  // Merge data
  const mergedData = result.data.map(item => {
    const rujukan = rujukanMap.get(item.idKunjungan);
    return {
      ...item,
      isReferral: !!rujukan,
      referralFrom: rujukan?.instalasiPerujuk || null,
    };
  });

  return {
    status: 200,
    message: 'Data berhasil diambil',
    data: mergedData as any,
    total: result.meta.total,
    page: result.meta.page,
    limit: result.meta.limit,
  };
};

export const getIgdById = async (id: string) => {
  const item = await igdRepository.findById(id);
  if (!item) return null;

  let rujukan = null;
  if (item.idKunjungan) {
    rujukan = await prisma.rujukan.findUnique({
      where: { idKunjungan: item.idKunjungan }
    });
  }

  return {
    ...item,
    isReferral: !!rujukan,
    referralFrom: rujukan?.instalasiPerujuk || null,
  };
};

export const createIgd = async (data: RegisterIgdCreateDTO) => {
  const formattedData: Prisma.RegisterIgdCreateInput = {
    ...data,
    tanggalRencanaRanap: data.tanggalRencanaRanap ? new Date(data.tanggalRencanaRanap) : null,
    tanggalRegistrasi: data.tanggalRegistrasi ? new Date(data.tanggalRegistrasi) : null,
    tanggalPulang: data.tanggalPulang ? new Date(data.tanggalPulang) : null,
    tanggalLahir: data.tanggalLahir ? new Date(data.tanggalLahir) : null,
    tanggalRujukanEksternal: data.tanggalRujukanEksternal ? new Date(data.tanggalRujukanEksternal) : null,
  };
  return await igdRepository.create(formattedData);
};

export const updateIgd = async (id: string, data: Partial<RegisterIgdCreateDTO>) => {
  const existing = await igdRepository.findById(id);
  if (!existing) throw new Error('Data not found');

  const formattedData: Prisma.RegisterIgdUpdateInput = {
    ...data,
    tanggalRencanaRanap: data.tanggalRencanaRanap ? new Date(data.tanggalRencanaRanap) : existing.tanggalRencanaRanap,
    tanggalRegistrasi: data.tanggalRegistrasi ? new Date(data.tanggalRegistrasi) : existing.tanggalRegistrasi,
    tanggalPulang: data.tanggalPulang ? new Date(data.tanggalPulang) : existing.tanggalPulang,
    tanggalLahir: data.tanggalLahir ? new Date(data.tanggalLahir) : existing.tanggalLahir,
    tanggalRujukanEksternal: data.tanggalRujukanEksternal ? new Date(data.tanggalRujukanEksternal) : existing.tanggalRujukanEksternal,
  };
  return await igdRepository.update(id, formattedData);
};

export const deleteIgd = async (id: string) => {
  const existing = await igdRepository.findById(id);
  if (!existing) throw new Error('Data not found');
  return await igdRepository.remove(id);
};

export const importFromExcel = async (fileBuffer: Buffer) => {
  const workbook = xlsx.read(fileBuffer, { type: 'buffer' });
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  // Don't use defval:null to skip empty rows/columns in first parsing
  const rawData: any[] = xlsx.utils.sheet_to_json(worksheet);

  if (rawData.length === 0) {
    console.warn('Excel file is empty or has no data rows');
    return { count: 0, message: 'File Excel kosong atau tidak memiliki data' };
  }

  const results: Prisma.RegisterIgdCreateManyInput[] = [];

  const fieldMapping: Record<string, string> = {
    'idKunjungan': 'idKunjungan',
    'idTagihan': 'idTagihan',
    'idAsesmenMedis': 'idAsesmenMedis',
    'id_kunjungan': 'idKunjungan',
    'id_tagihan': 'idTagihan',
    'noRM': 'noRM',
    'no_rm': 'noRM',
    'norm': 'noRM',
    'namaPasien': 'namaPasien',
    'nama_pasien': 'namaPasien',
    'nik': 'nik',
    'jenisKelamin': 'jenisKelamin',
    'jenis_kelamin': 'jenisKelamin',
    'jk': 'jenisKelamin',
    'tanggalLahir': 'tanggalLahir',
    'tanggal_lahir': 'tanggalLahir',
    'umur': 'umur',
    'alamatLengkap': 'alamatLengkap',
    'alamat': 'alamatLengkap',
    'diagnosa': 'diagnosa',
    'tindakan': 'tindakan',
    'jaminan': 'jaminan',
    'dokter': 'dokter',
    'poliklinik': 'poliklinik',
    'tanggalRegistrasi': 'tanggalRegistrasi',
    'tanggal_registrasi': 'tanggalRegistrasi',
    'tanggalPulang': 'tanggalPulang',
    'tanggal_pulang': 'tanggalPulang',
  };

  const allowedFields = [
    'idKunjungan', 'idTagihan', 'idAsesmenMedis', 'tanggalRencanaRanap', 
    'tanggalRegistrasi', 'tanggalPulang', 'noRM', 'namaPasien', 'nik', 
    'tanggalLahir', 'umur', 'jenisKelamin', 'keteranganPasien', 'hakKelasBPJS', 
    'kelasKunjungan', 'rsRujukanEksternal', 'tanggalRujukanEksternal', 'provinsi', 
    'kota', 'kecamatan', 'kelurahan', 'alamatLengkap', 'spesialis', 'jaminan', 
    'noAsuransi', 'noSEP', 'instalasi', 'bed', 'ruangan', 'dokter', 'jadwalDokter', 
    'poliklinik', 'diagnosa', 'diagnosaSekunder', 'tindakan', 'tindakanSekunder', 
    'los', 'statusHapus', 'statusBatal', 'tindakLanjut', 'deletedDate', 'deletedUser', 
    'createdAt', 'updatedAt'
  ];

  // Create a normalized map for easier matching (lowercase, alphanumeric only)
  const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const normalizedAllowedMap: Record<string, string> = {};
  allowedFields.forEach(f => {
    normalizedAllowedMap[normalize(f)] = f;
  });

  for (const row of rawData) {
    const formattedRow: any = {};
    for (const rawKey of Object.keys(row)) {
      const key = rawKey.trim();
      const normKey = normalize(key);
      
      // Check field mapping first, then normalized map, then exact allowedFields
      let targetKey = fieldMapping[key] || normalizedAllowedMap[normKey];

      if (!targetKey && allowedFields.includes(key as any)) {
        targetKey = key;
      }

      if (!targetKey) continue;
      
      const value = row[rawKey];
      if (value === null || value === undefined || value === '') {
        formattedRow[targetKey] = null;
        continue;
      }

      if (targetKey.startsWith('tanggal') || targetKey === 'createdAt' || targetKey === 'updatedAt' || targetKey === 'deletedDate') {
        if (typeof value === 'number') {
            // Excel stores dates as number of days since 1900-01-01
            const parsedDate = new Date((value - (25567 + 1)) * 86400 * 1000);
            formattedRow[targetKey] = isNaN(parsedDate.getTime()) ? null : parsedDate;
        } else {
            const parsedDate = new Date(value);
            formattedRow[targetKey] = isNaN(parsedDate.getTime()) ? null : parsedDate;
        }
      } else if (targetKey === 'umur' || targetKey === 'los') {
        const parsedInt = typeof value === 'number' ? value : parseInt(String(value), 10);
        formattedRow[targetKey] = isNaN(parsedInt) ? null : parsedInt;
      } else if (targetKey.startsWith('status')) {
        if (typeof value === 'boolean') {
          formattedRow[targetKey] = value;
        } else {
          formattedRow[targetKey] = String(value).toLowerCase() === 'true' || String(value) === '1' || String(value).toLowerCase() === 'aktif';
        }
      } else {
        formattedRow[targetKey] = String(value);
      }
    }

    if (Object.keys(formattedRow).length > 0) {
      results.push(formattedRow);
    }
  }

  console.log(`Prepared ${results.length} rows for insertion.`);
  if (results.length > 0) {
    const detail = await igdRepository.createMany(results);
    
    // Sync each row with the Pasien table (by noRM)
    for (const row of results) {
       if (row.noRM) {
         try {
           const existingPatient = await prisma.pasien.findFirst({
             where: { noRM: row.noRM as string }
           });

           const patientData = {
               namaPasien: row.namaPasien || null,
               nik: row.nik || null,
               tanggalLahir: row.tanggalLahir ? new Date(row.tanggalLahir as any) : null,
               umur: row.umur || null,
               jenisKelamin: row.jenisKelamin || null,
               provinsi: row.provinsi || null,
               kota: row.kota || null,
               kecamatan: row.kecamatan || null,
               kelurahan: row.kelurahan || null,
               alamatLengkap: row.alamatLengkap || null,
               jaminan: row.jaminan || null,
               noAsuransi: row.noAsuransi || null,
           };

           if (existingPatient) {
             await prisma.pasien.update({
               where: { id: existingPatient.id },
               data: patientData
             });
           } else {
             await prisma.pasien.create({
               data: {
                 noRM: row.noRM as string,
                 ...patientData
               }
             });
           }
         } catch (err) {
           console.error(`Error syncing patient data for noRM ${row.noRM}:`, err);
           // Continue processing other rows
         }
       }
    }
    
    console.log('Import result:', detail);
    return detail;
  }
  return { count: 0, message: 'Tidak ada data valid yang bisa diimport' };
};
export const checkReferralStatus = async (idKunjungan: string) => {
  const rujukan = await prisma.rujukan.findUnique({
    // @ts-ignore
    where: { idKunjungan }
  });

  return {
    isReferral: !!rujukan,
    data: rujukan || null
  };
};
