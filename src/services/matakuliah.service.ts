import { prisma } from '../prisma';

export const matakuliahService = {
  //create Mata Kuliah
  create(data: {
    nama: string;
    kode_unik: string;
    nama_dosen: string;
    url_image?: string | null;
  }) {
    return prisma.mataKuliah.create({ data });
  },

  //tampilin semua Mata Kuliah beserta Mahasiswanya (tiap Mahasiswa hanya 1x per Mata Kuliah)
  async list() {
    const matkulList = await prisma.mataKuliah.findMany({
      orderBy: { id: 'asc' },
      include: {
        kelas: {
          include: { mahasiswa: true },
        },
      },
    });

    return matkulList.map((mk) => {
      //pake Map berdasarkan mahasiswa.id agar mahasiswa yang ikut >1 jadwal tetap hanya muncul 1x
      const mahasiswaUnik = new Map<number, { id: number; nama: string; nim: string }>();
      for (const k of mk.kelas) {
        mahasiswaUnik.set(k.mahasiswa.id, k.mahasiswa);
      }

      return {
        id: mk.id,
        nama: mk.nama,
        kode_unik: mk.kode_unik,
        nama_dosen: mk.nama_dosen,
        url_image: mk.url_image,
        mahasiswa: Array.from(mahasiswaUnik.values()),
      };
    });
  },

  //tampilin semua jadwal kelas (tanggal & jam) berdasarkan ID Mata Kuliah
  async getJadwal(matakuliahId: number) {
    const matakuliah = await prisma.mataKuliah.findUnique({
      where: { id: matakuliahId },
    });
    if (!matakuliah) return null;

    const jadwal = await prisma.kelas.findMany({
      where: { matakuliah_id: matakuliahId },
      select: {
        tanggalKelas: true,
        jamKelas: true,
      },
      distinct: ['tanggalKelas', 'jamKelas'],
      orderBy: [{ tanggalKelas: 'asc' }, { jamKelas: 'asc' }],
    });

    return {
      matakuliah,
      jadwal: jadwal.map((j) => ({
        tanggalKelas: j.tanggalKelas.toISOString().slice(0, 10),
        jamKelas: j.jamKelas,
      })),
    };
  },

  //update Mata Kuliah berdasarkan ID
  update(
    id: number,
    data: {
      nama: string;
      kode_unik: string;
      nama_dosen: string;
      url_image?: string | null;
    }
  ) {
    return prisma.mataKuliah.update({
      where: { id },
      data,
    });
  },

  //hapus Mata Kuliah berdasarkan ID
  remove(id: number) {
    return prisma.mataKuliah.delete({
      where: { id },
    });
  },
};