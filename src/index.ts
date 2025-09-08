import express, { Request, Response } from "express";
import path from "path";
import { getHomologatedStudy } from "./insurance-coverage";
import cors from 'cors';

const app = express();

// Enable CORS for all routes
app.use(cors());

// Serve static files from frontend directory
app.use(express.static(path.join(__dirname, '../frontend')));

const port = process.env.PORT || 3000;

// Health check endpoint
app.get("/health", (_req: Request, res: Response) => {
    res.status(200).json({ status: "ok" });
});

// Ping endpoint
app.get("/ping", (_req: Request, res: Response) => {
    res.send("pong");
});

// API endpoint for coverage validation
app.get("/homologate-study/:study", async (req: Request, res: Response) => {
    const study = decodeURIComponent(req.params.study);
    
    try {
        const result = await getHomologatedStudy(study);

        if (!result.coverage) {
            res.status(404).json({ error: "Coverage not found", result });
        } else {
            res.json(result);
        }

    } catch (error) {
        console.error("Error fetching insurance coverage:", error);
        res.status(500).json({ error: "Error fetching insurance coverage" });
    }
});

// Catch-all handler to serve index.html for SPA routing
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(port, () => {
    console.log(`🚀 Insurance Coverage Server running at http://localhost:${port}`);
    console.log(`📱 Frontend available at http://localhost:${port}`);
    console.log(`🔍 API endpoints:`);
    console.log(`   - GET /health`);
    console.log(`   - GET /ping`);
    console.log(`   - GET /homologate-study/:study`);
});
