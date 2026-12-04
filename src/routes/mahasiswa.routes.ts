import { Router } from 'express';
import * as controller from '../controllers/mahasiswa.controller';

const router = Router();

router.post('/', controller.create);
router.get('/', controller.list);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);
router.post('/:id/kelas', controller.addToMataKuliah);

export default router;