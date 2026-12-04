import { Prisma } from '@prisma/client';
import { ErrorRequestHandler } from 'express';

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2025') {
      res.status(404).json({ error: 'Data tidak ditemukan' });
      return;
    }
    if (error.code === 'P2002') {
      res.status(409).json({ error: 'Data unik (NIM atau kode_unik) sudah terdaftar' });
      return;
    }
    if (error.code === 'P2003') {
      res.status(404).json({ error: 'ID MataKuliah atau Mahasiswa tidak ditemukan' });
      return;
    }
  }
  console.error(error);
  res.status(500).json({ error: 'Internal server error' });
};