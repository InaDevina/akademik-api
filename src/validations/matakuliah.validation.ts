import { z } from 'zod';

export const idParam = z.coerce.number().int().positive();

export const matakuliahSchema = z.object({
  nama: z.string().trim().min(1, 'nama wajib diisi'),
  kode_unik: z.string().trim().min(1, 'kode_unik wajib diisi'),
  nama_dosen: z.string().trim().min(1, 'nama_dosen wajib diisi'),
  url_image: z.string().url('url_image harus berupa link URL yang valid').nullable().optional(),
}).strict();