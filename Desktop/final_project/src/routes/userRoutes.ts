import express from 'express';
import {
  createUser,
  indexUsers,
  showUser,
  authenticateUser
} from '../handlers/userHandler';

const router = express.Router();

router.post('/users', createUser);
router.get('/users', indexUsers);
router.get('/users/:id', showUser);
router.post('/users/authenticate', authenticateUser);

export default router;
