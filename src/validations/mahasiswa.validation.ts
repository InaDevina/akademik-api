import { z } from 'zod';

export const idParam = z.coerce.number().int().positive();

export const mahasiswaSchema = z.object({
  nama: z.string().trim().min(1, 'nama wajib diisi'),
  nim: z.string().trim().min(1, 'nim wajib diisi'),
}).strict();

export const addKelasSchema = z.object({
  matakuliah_id: z.number().int().positive('matakuliah_id harus angka bulat positif'),
  tanggalKelas: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'tanggalKelas harus berformat YYYY-MM-DD')
    .refine((val) => {
      const date = new Date(val);
      return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === val;
    }, 'tanggalKelas bukan tanggal kalender yang valid'),
  jamKelas: z.string().trim().min(1, 'jamKelas wajib diisi'),
}).strict();