import { prisma } from '../prisma';

export const mahasiswaService = {
  //create mahasiswa
  create(data: { nama: string; nim: string }) {
    return prisma.mahasiswa.create({ data });
  },

  //tampilin semua mahasiswa
  list() {
    return prisma.mahasiswa.findMany({
      orderBy: { id: 'asc' },
    });
  },

  //update mahasiswa berdasarkan id
  update(id: number, data: { nama: string; nim: string }) {
    return prisma.mahasiswa.update({
      where: { id },
      data,
    });
  },

  //hapus mahasiswa berdasarkan id
  remove(id: number) {
    return prisma.mahasiswa.delete({
      where: { id },
    });
  },

  //tambah mahasiswa ke Mata Kuliah + tanggal & jam kelas
  addToMataKuliah(
    mahasiswa_id: number,
    data: { matakuliah_id: number; tanggalKelas: Date; jamKelas: string }
  ) {
    return prisma.kelas.create({
      data: {
        mahasiswa_id,
        matakuliah_id: data.matakuliah_id,
        tanggalKelas: data.tanggalKelas,
        jamKelas: data.jamKelas,
      },
    });
  },
};