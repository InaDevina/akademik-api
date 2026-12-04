import 'dotenv/config';
import process from 'node:process';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.$executeRawUnsafe(
  'TRUNCATE TABLE kelas, mahasiswa, matakuliah RESTART IDENTITY CASCADE'
);

  const mk1 = await prisma.mataKuliah.create({
    data: {
      nama: 'Visual Programming',
      kode_unik: 'MK001',
      nama_dosen: 'Pak Mychael',
      url_image: 'https://example.com/vp.jpg',
    },
  });

  const mk2 = await prisma.mataKuliah.create({
    data: {
      nama: 'Database',
      kode_unik: 'MK002',
      nama_dosen: 'Bu Laura',
      url_image: 'https://example.com/db.jpg',
    },
  });

  const m1 = await prisma.mahasiswa.create({ data: { nama: 'Arya', nim: '2024001' } });
  const m2 = await prisma.mahasiswa.create({ data: { nama: 'Reuben', nim: '2024002' } });
  const m3 = await prisma.mahasiswa.create({ data: { nama: 'John', nim: '2024003' } });
  const m4 = await prisma.mahasiswa.create({ data: { nama: 'Timothy', nim: '2024004' } });
  const m5 = await prisma.mahasiswa.create({ data: { nama: 'Christian', nim: '2024005' } });

  //Hubungkan di pivot tabel Kelas
  await prisma.kelas.createMany({
    data: [
      { matakuliah_id: mk1.id, mahasiswa_id: m1.id, tanggalKelas: new Date('2026-03-10'), jamKelas: '08:00' },
      { matakuliah_id: mk1.id, mahasiswa_id: m2.id, tanggalKelas: new Date('2026-03-10'), jamKelas: '08:00' },
      { matakuliah_id: mk2.id, mahasiswa_id: m3.id, tanggalKelas: new Date('2026-03-11'), jamKelas: '10:00' },
      { matakuliah_id: mk2.id, mahasiswa_id: m4.id, tanggalKelas: new Date('2026-03-11'), jamKelas: '10:00' },
      { matakuliah_id: mk1.id, mahasiswa_id: m5.id, tanggalKelas: new Date('2026-03-10'), jamKelas: '08:00' },
      { matakuliah_id: mk2.id, mahasiswa_id: m5.id, tanggalKelas: new Date('2026-03-11'), jamKelas: '10:00' },
    ],
  });
  console.log('Dummy data berhasil dimasukkan!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());