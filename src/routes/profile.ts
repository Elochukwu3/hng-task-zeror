import { Request, Response, Router } from "express";
import fetchCatFact from "../utils/fetchCat";
import { EMAIL, NAME, STACK } from "../constants/data";
import status from "../constants/statusMsg";

const app = Router();
const profileData = {
  status: status.success,
  user: {
    email: EMAIL,
    name: NAME,
    stack: STACK,
  },
};
const profileRoute = async (req: Request, res: Response) => {
  try {
    const catFact = await fetchCatFact();

    res.setHeader("Content-Type", "application/json");
    res.status(200).json({
      ...profileData,
      timestamp: new Date().toISOString(),
      fact: catFact,
    });
  } catch (error) {
    console.log(error);

    res.status(503).json({
      ...profileData,
      timestamp: new Date().toISOString(),
      fact: error instanceof Error ? error.message : String(error),
    });
  }
};
app.use("/me", profileRoute);

export default app;
