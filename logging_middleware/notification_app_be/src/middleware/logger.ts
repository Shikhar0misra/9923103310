import { Request, Response, NextFunction } from "express";
export const logger =(
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const start = Date.now();

    console.log(
        '[${newDate().toISOString()}] ${req.method} ${req.url}');

    res.on("finish", ()=> { const duration =Date.now() - start;
    
        console.log(
            '[Response] ${req.method} ${req.url} ${res.statusCode} ${duration}ms'
        );
    });

    next();
};