import passport from "passport";
import type { Request, Response, NextFunction } from "express";

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
    passport.authenticate("jwt", { session: false }, (err: Error, user: Express.User) => {
        if (err || !user) {
            return res.status(401).json({ error: "Unauthorized" });
        }
        req.user = user;
        next();
    })(req, res, next);
};