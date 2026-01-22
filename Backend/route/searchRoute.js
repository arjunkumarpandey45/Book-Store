

import express from 'express'
import { searchBook } from '../controller/searchQuery.js'
const router =express.Router()
router.get('/',searchBook)
export default router