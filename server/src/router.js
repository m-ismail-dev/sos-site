import { Router } from 'express';
import * as controllers from './controller.js'

const router = Router();

router.use('/health', (req, res) => res.json({ status: "ok" }));
router.get('/categories', controllers.listCategories);
router.get('/categories/:id', controllers.getCategory);
router.get('/providers', controllers.listProviders);
router.get('/providers/:id', controllers.getProvider);
// router.get('/areas', controllers.listAreas);
// router.get('/areas/:id', controllers.getArea);
// router.get('/emergencies', controllers.listEmergencies);
// router.get('/categories/:id', controllers.getEmergency);
// router.get('/instructions', controllers.listInstructions);
// router.get('/instructions/:id', controllers.getInstruction);

export default router;
