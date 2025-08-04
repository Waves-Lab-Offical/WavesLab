import express, { Application, Request, Response } from 'express';
import dotenv from 'dotenv';
import chalk from 'chalk';
import getPublicIP from './utils/hostname';

dotenv.config();

const app: Application = express();

const PORT: number = parseInt(process.env.PORT || '3000', 10);

app.get('/', (req: Request, res: Response): void => {
    res.json({
        success: true,
        detail: 'Hello developer! Welcome to the Node.js API.'
    });
});

app.listen(PORT, async (): Promise<void> => {
    const ip = await getPublicIP()
    console.log(
        chalk.green.bold(`Server running on `) +
        chalk.cyanBright(`http://${ip}:${PORT}`)
    );
});