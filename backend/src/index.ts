import express, { Request, Response } from "express";
import { getHomologatedStudy } from "./insurance-coverage";
import cors from 'cors';

const app = express();

app.use(cors());

const port = 3000;

app.get("/health", (_req: Request, res: Response) => {
    res.status(200).json({ status: "ok" });
});
app.get("/ping", (_req: Request, res: Response) => {
    res.send("pong");
})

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

app.listen(port, () => {
    console.log(`The server is running at http://localhost:${port}`);
});