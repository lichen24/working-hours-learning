import { Request, Response } from "express";

const heartbeatRoute = async (req: Request, res: Response) => {
  res.status(200).send({ userId: req.user!.userId });
};

export const authController = {
  heartbeatRoute,
};
