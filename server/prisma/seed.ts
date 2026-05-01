/// <reference types="node" />
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // Hash password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash('admin123', salt);

  // Check if admin already exists
  const existingAdmin = await prisma.user.findUnique({
    where: { username: 'admin' },
  });

  if (existingAdmin) {
    console.log('Admin user already exists!');
    return;
  }

  // Create Pegawai
  const pegawai = await prisma.pegawai.create({
    data: {
      nik: '1234567890123456',
      namaLengkap: 'Administrator',
      tanggalLahir: new Date('1990-01-01'),
      jenisKelamin: 'LAKI_LAKI',
      status: 'ACTIVE',
    },
  });

  // Create User
  const user = await prisma.user.create({
    data: {
      username: 'admin',
      password: hashedPassword,
      status: 'ACTIVE',
      pegawaiId: pegawai.id,
    },
  });

  // --- MASTER DATA SEEDING ---

  console.log('Seeding Master Agama...');
  const agamas = ['Islam', 'Kristen', 'Katolik', 'Hindu', 'Budha', 'Khonghucu', 'Lainnya'];
  for (const agama of agamas) {
    const existing = await prisma.masterAgama.findFirst({ where: { desc: agama } });
    if (!existing) {
      await prisma.masterAgama.create({ data: { desc: agama } });
    }
  }

  console.log('Seeding Master Pendidikan...');
  const pendidikans = ['SD', 'SMP', 'SMA', 'D1', 'D2', 'D3', 'D4', 'S1', 'S2', 'S3'];
  for (const pend of pendidikans) {
    const existing = await prisma.masterPendidikan.findFirst({ where: { desc: pend } });
    if (!existing) {
      await prisma.masterPendidikan.create({ data: { desc: pend } });
    }
  }

  console.log('Seeding Master Hubungan...');
  const hubungans = ['Suami', 'Istri', 'Anak', 'Ayah', 'Ibu', 'Saudara Kandung'];
  for (const hub of hubungans) {
    const existing = await prisma.masterHubungan.findFirst({ where: { desc: hub } });
    if (!existing) {
      await prisma.masterHubungan.create({ data: { desc: hub } });
    }
  }

  console.log('Seeding Master Jabatan...');
  const jabatans = [
    'Direktur',
    'Kepala Bidang',
    'Kepala Seksi',
    'Staf',
    'Pelaksana',
    'Dokter Spesialis',
    'Dokter Umum',
    'Perawat',
    'Bidan',
    'Apoteker',
    'Analis Kesehatan',
  ];
  for (const jabatan of jabatans) {
    const existing = await prisma.masterJabatan.findFirst({ where: { desc: jabatan } });
    if (!existing) {
      await prisma.masterJabatan.create({ data: { desc: jabatan } });
    }
  }

  console.log('Seeding Master Unit...');
  const units = [
    'IGD',
    'ICU',
    'Rawat Inap',
    'Rawat Jalan',
    'Farmasi',
    'Laboratorium',
    'Radiologi',
    'Bedah Central',
    'Administrasi',
    'Keuangan',
    'SDM',
    'IT',
    'Poli Klinik',
  ];
  for (const unit of units) {
    const existing = await prisma.masterUnit.findFirst({ where: { desc: unit } });
    if (!existing) {
      await prisma.masterUnit.create({ data: { desc: unit } });
    }
  }

  console.log('Seeding Master Jaminan...');
  const jaminans = ['Umum', 'BPJS Kesehatan', 'Jatah Perusahaan', 'Asuransi Swasta'];
  for (const jaminan of jaminans) {
    const existing = await prisma.masterJaminan.findFirst({ where: { desc: jaminan } });
    if (!existing) {
      await prisma.masterJaminan.create({ data: { desc: jaminan } });
    }
  }

  console.log('Seeding Master Spesialis...');
  const spesialis = ['Bedah', 'Penyakit Dalam', 'Anestesi', 'Obgyn', 'Orthopedi'];
  for (const sp of spesialis) {
    const existing = await prisma.masterSpesialis.findFirst({ where: { desc: sp } });
    if (!existing) {
      await prisma.masterSpesialis.create({ data: { desc: sp } });
    }
  }

  console.log('Seeding Dokters...');
  const sampleDokters = [
    { nip: 'D001', nama: 'dr. Ahmad, Sp.B', spesialis: 'Bedah' },
    { nip: 'D002', nama: 'dr. Siti, Sp.OG', spesialis: 'Obgyn' },
    { nip: 'D003', nama: 'dr. Bambang, Sp.OT', spesialis: 'Orthopedi' },
    { nip: 'D004', nama: 'dr. Linda, Sp.B', spesialis: 'Bedah' },
  ];

  for (const d of sampleDokters) {
    const existingDokter = await prisma.dokter.findUnique({ where: { nip: d.nip } });
    if (!existingDokter) {
      // Create Pegawai first
      const p = await prisma.pegawai.create({
        data: {
          nik: Math.random().toString().slice(2, 18),
          namaLengkap: d.nama,
          tanggalLahir: new Date('1980-01-01'),
          jenisKelamin: 'LAKI_LAKI',
          status: 'ACTIVE',
          nip: d.nip,
        }
      });

      const sp = await prisma.masterSpesialis.findFirst({ where: { desc: d.spesialis } });
      
      await prisma.dokter.create({
        data: {
          nip: d.nip,
          idSpesialis: sp!.id,
          status: 1
        }
      });
    }
  }

  console.log('Seeding Master Tempat Lahir...');
  const cities = ['Jakarta', 'Surabaya', 'Bandung', 'Bekasi', 'Medan', 'Semarang', 'Palembang', 'Makassar', 'Denpasar'];
  for (const city of cities) {
    const existing = await prisma.masterTempatLahir.findFirst({ where: { desc: city } });
    if (!existing) {
      await prisma.masterTempatLahir.create({ data: { desc: city } });
    }
  }

  console.log('Seeding Master Penyakit...');
  const penyakitList = ['ISPA', 'Hipertensi', 'Diabetes Melitus', 'Gastritis', 'TBC', 'Demam Berdarah'];
  for (const penyakit of penyakitList) {
    const existing = await prisma.masterPenyakit.findFirst({ where: { desc: penyakit } });
    if (!existing) {
      await prisma.masterPenyakit.create({ data: { desc: penyakit } });
    }
  }

  // --- SDMK HIERARCHY SEEDING ---
  console.log('Seeding SDMK Hierarchy...');

  const sdmkData = [
    {
      kategori: 'Tenaga Kesehatan',
      rumpun: [
        {
          nama: 'Medis',
          subRumpun: [
            {
              nama: 'Medis',
              jenis: ['Dokter Umum', 'Dokter Spesialis Bedah', 'Dokter Spesialis Penyakit Dalam'],
            },
          ],
        },
        {
          nama: 'Keperawatan',
          subRumpun: [
            {
              nama: 'Keperawatan',
              jenis: ['Perawat'],
            },
          ],
        },
        {
          nama: 'Kebidanan',
          subRumpun: [
            {
              nama: 'Kebidanan',
              jenis: ['Bidan'],
            },
          ],
        },
        {
          nama: 'Kefarmasian',
          subRumpun: [
            {
              nama: 'Kefarmasian',
              jenis: ['Apoteker', 'Asisten Apoteker'],
            },
          ],
        },
      ],
    },
    {
      kategori: 'Tenaga Penunjang',
      rumpun: [
        {
          nama: 'Dukungan Manajemen',
          subRumpun: [
            {
              nama: 'Dukungan Manajemen',
              jenis: ['Tenaga Administrasi', 'Tenaga Umum'],
            },
          ],
        },
      ],
    },
  ];

  for (const kat of sdmkData) {
    let kategori = await prisma.kategoriSdmk.findFirst({ where: { desc: kat.kategori } });
    if (!kategori) {
      kategori = await prisma.kategoriSdmk.create({ data: { desc: kat.kategori } });
    }

    for (const rum of kat.rumpun) {
      let rumpun = await prisma.rumpunSdmk.findFirst({
        where: { desc: rum.nama, kategoriSdmkId: kategori.id },
      });
      if (!rumpun) {
        rumpun = await prisma.rumpunSdmk.create({
          data: { desc: rum.nama, kategoriSdmkId: kategori.id },
        });
      }

      for (const sub of rum.subRumpun) {
        let subRumpun = await prisma.subRumpunSdmk.findFirst({
          where: { desc: sub.nama, rumpunSdmkId: rumpun.id },
        });
        if (!subRumpun) {
          subRumpun = await prisma.subRumpunSdmk.create({
            data: { desc: sub.nama, rumpunSdmkId: rumpun.id },
          });
        }

        for (const jen of sub.jenis) {
          const existingJenis = await prisma.jenisSdmk.findFirst({
            where: { desc: jen, subRumpunSdmkId: subRumpun.id },
          });
          if (!existingJenis) {
            await prisma.jenisSdmk.create({
              data: { desc: jen, subRumpunSdmkId: subRumpun.id },
            });
          }
        }
      }
    }
  }

  console.log('Seeding finished.');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
