import express, { Request, Response } from 'express';
import cors from 'cors';
import { calculatePredictions } from './logic/farmLogic';
import { getRotationPlan } from './logic/rotationData';
import { FarmContext } from './types/FarmContext';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;

app.post('/api/analyze', (req: Request, res: Response) => {
    try {
        const context: FarmContext = req.body;
        if (!context || !context.crop) {
            return res.status(400).json({ error: 'Invalid farm context' });
        }
        const result = calculatePredictions(context);
        return res.json(result);
    } catch (error) {
        console.error("Error in analysis:", error);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

app.get('/api/rotation', (req: Request, res: Response) => {
    try {
        const crop = req.query.crop as string;
        const soil = req.query.soil as string;

        if (!crop) {
            return res.status(400).json({ error: 'Crop, query parameter is required' });
        }

        const plan = getRotationPlan(crop, soil);
        return res.json(plan);
    } catch (error) {
        console.error("Error in rotation:", error);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});
