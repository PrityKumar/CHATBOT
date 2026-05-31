//express router

import express from 'express';
import { Message } from '../controllers/chatbot.message';

const router=express.Router();

router.post("/message",Message)

export default router;