CREATE TABLE "matakuliah" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "kode_unik" TEXT NOT NULL,
    "nama_dosen" TEXT NOT NULL,
    "url_image" TEXT,

    CONSTRAINT "matakuliah_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "mahasiswa" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "nim" TEXT NOT NULL,

    CONSTRAINT "mahasiswa_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "kelas" (
    "id" SERIAL NOT NULL,
    "matakuliah_id" INTEGER NOT NULL,
    "mahasiswa_id" INTEGER NOT NULL,
    "tanggalKelas" DATE NOT NULL,
    "jamKelas" TEXT NOT NULL,

    CONSTRAINT "kelas_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "matakuliah_kode_unik_key" ON "matakuliah"("kode_unik");

CREATE UNIQUE INDEX "mahasiswa_nim_key" ON "mahasiswa"("nim");

ALTER TABLE "kelas" ADD CONSTRAINT "kelas_matakuliah_id_fkey" FOREIGN KEY ("matakuliah_id") REFERENCES "matakuliah"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "kelas" ADD CONSTRAINT "kelas_mahasiswa_id_fkey" FOREIGN KEY ("mahasiswa_id") REFERENCES "mahasiswa"("id") ON DELETE CASCADE ON UPDATE CASCADE;
