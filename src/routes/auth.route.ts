import express from "express"
import { login, logout, register } from "../controllers/auth.controller.js";

const router: express.Router = express.Router()

// POST /api/auth/register
// @details Users will be registered to database
router.post('/register', register);

// POST /api/auth/login
// @details Users can log in
router.post('/login', login);

// GET /api/auth/logout
// @details Users can log out
router.get('/logout', logout);

export default router