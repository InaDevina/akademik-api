import { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { matakuliahService } from '../services/matakuliah.service';
import { idParam, matakuliahSchema } from '../validations/matakuliah.validation';

//POST /matakuliah
export async function create(req: Request, res: Response, next: NextFunction) {
  const input = matakuliahSchema.safeParse(req.body);
  if (!input.success) {
    return res.status(400).json({ error: z.prettifyError(input.error) });
  }
  try {
    const data = await matakuliahService.create({
      ...input.data,
      url_image: input.data.url_image ?? null,
    });
    return res.status(201).json(data);
  } catch (error) {
    return next(error);
  }
}

//GET /matakuliah
export async function list(_req: Request, res: Response, next: NextFunction) {
  try {
    const data = await matakuliahService.list();
    return res.json(data);
  } catch (error) {
    return next(error);
  }
}

//GET /matakuliah/:id/jadwal
export async function getJadwal(req: Request, res: Response, next: NextFunction) {
  const id = idParam.safeParse(req.params.id);
  if (!id.success) {
    return res.status(400).json({ error: 'ID mata kuliah tidak valid' });
  }
  try {
    const data = await matakuliahService.getJadwal(id.data);
    if (!data) {
      return res.status(404).json({ error: 'Mata kuliah tidak ditemukan' });
    }
    return res.json(data);
  } catch (error) {
    return next(error);
  }
}

//PUT /matakuliah/:id
export async function update(req: Request, res: Response, next: NextFunction) {
  const id = idParam.safeParse(req.params.id);
  if (!id.success) {
    return res.status(400).json({ error: 'ID mata kuliah tidak valid' });
  }
  const input = matakuliahSchema.safeParse(req.body);
  if (!input.success) {
    return res.status(400).json({ error: z.prettifyError(input.error) });
  }
  try {
    const data = await matakuliahService.update(id.data, {
      ...input.data,
      url_image: input.data.url_image ?? null,
    });
    return res.json(data);
  } catch (error) {
    return next(error);
  }
}

//DELETE /matakuliah/:id
export async function remove(req: Request, res: Response, next: NextFunction) {
  const id = idParam.safeParse(req.params.id);
  if (!id.success) {
    return res.status(400).json({ error: 'ID mata kuliah tidak valid' });
  }
  try {
    await matakuliahService.remove(id.data);
    return res.json({ message: 'Mata kuliah berhasil dihapus' });
  } catch (error) {
    return next(error);
  }
}