import { Router } from 'express';
import * as controllers from './controller.js'
import { validate, idSchema } from './validation.js';

const router = Router();

router.use('/health', (req, res) => res.json({ status: "ok" }));

router.get('/categories', controllers.listCategories);
router.get('/categories/:id', validate(idSchema), controllers.getCategory);
router.get('/providers', controllers.listProviders);
router.get('/providers/:id', validate(idSchema), controllers.getProvider);

export default router;
