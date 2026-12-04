import { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { mahasiswaService } from '../services/mahasiswa.service';
import { addKelasSchema, idParam, mahasiswaSchema } from '../validations/mahasiswa.validation';

//POST /mahasiswa
export async function create(req: Request, res: Response, next: NextFunction) {
  const input = mahasiswaSchema.safeParse(req.body);
  if (!input.success) {
    return res.status(400).json({ error: z.prettifyError(input.error) });
  }
  try {
    const data = await mahasiswaService.create(input.data);
    return res.status(201).json(data);
  } catch (error) {
    return next(error);
  }
}

//GET /mahasiswa
export async function list(_req: Request, res: Response, next: NextFunction) {
  try {
    const data = await mahasiswaService.list();
    return res.json(data);
  } catch (error) {
    return next(error);
  }
}

//PUT /mahasiswa/:id
export async function update(req: Request, res: Response, next: NextFunction) {
  const id = idParam.safeParse(req.params.id);
  if (!id.success) {
    return res.status(400).json({ error: 'ID mahasiswa tidak valid' });
  }
  const input = mahasiswaSchema.safeParse(req.body);
  if (!input.success) {
    return res.status(400).json({ error: z.prettifyError(input.error) });
  }
  try {
    const data = await mahasiswaService.update(id.data, input.data);
    return res.json(data);
  } catch (error) {
    return next(error);
  }
}

//DELETE /mahasiswa/:id
export async function remove(req: Request, res: Response, next: NextFunction) {
  const id = idParam.safeParse(req.params.id);
  if (!id.success) {
    return res.status(400).json({ error: 'ID mahasiswa tidak valid' });
  }
  try {
    await mahasiswaService.remove(id.data);
    return res.json({ message: 'Mahasiswa berhasil dihapus' });
  } catch (error) {
    return next(error);
  }
}

//POST /mahasiswa/:id/kelas
export async function addToMataKuliah(req: Request, res: Response, next: NextFunction) {
  const id = idParam.safeParse(req.params.id);
  if (!id.success) {
    return res.status(400).json({ error: 'ID mahasiswa tidak valid' });
  }
  const input = addKelasSchema.safeParse(req.body);
  if (!input.success) {
    return res.status(400).json({ error: z.prettifyError(input.error) });
  }
  try {
    const data = await mahasiswaService.addToMataKuliah(id.data, {
      matakuliah_id: input.data.matakuliah_id,
      tanggalKelas: new Date(input.data.tanggalKelas),
      jamKelas: input.data.jamKelas,
    });
    return res.status(201).json(data);
  } catch (error) {
    return next(error);
  }
}