import express from 'express';
import VideoLog from '../models/VideoLog.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.get('/logs', authMiddleware, async (req, res) => {
  try {
    const logs = await VideoLog.find().sort({ timestamp: -1 }).limit(100);
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/log', authMiddleware, async (req, res) => {
  try {
    const { videoName, confidence, result, alertStatus, evidenceImage } = req.body;
    const newLog = new VideoLog({
      videoName,
      confidence,
      result,
      alertStatus,
      evidenceImage
    });
    await newLog.save();
    res.json(newLog);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/stats', authMiddleware, async (req, res) => {
  try {
    const totalAnalyzed = await VideoLog.countDocuments();
    const violenceCount = await VideoLog.countDocuments({ result: 'Violence' });
    const safeCount = totalAnalyzed - violenceCount;
    
    // Last 7 days stats mockup
    const dailyStats = [
      { day: 'Mon', value: 4 },
      { day: 'Tue', value: 7 },
      { day: 'Wed', value: 12 },
      { day: 'Thu', value: 5 },
      { day: 'Fri', value: 9 },
      { day: 'Sat', value: 15 },
      { day: 'Sun', value: 8 },
    ];

    res.json({ totalAnalyzed, violenceCount, safeCount, dailyStats });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
