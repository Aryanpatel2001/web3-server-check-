import type { NextFunction, Request, Response } from "express";

export function authMiddleware(req:Request , res:Response , next:NextFunction) {
    const authHeader = req.headers['authorization']
    if (!authHeader) {
        return res.status(401).json({ error: "Unauthorized" })
    }
    req.userId = "1"
    next()
}
  