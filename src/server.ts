import "dotenv/config";
import Express from "express";
import type { Request, Response } from "express";

const app = Express();
const router = Express.Router();

const PORT = process.env.PORT || 5000;

router.get("/server", (req: Request, res: Response) => {
  res.status(200).json({
    status: 200,
    message: "ok",
  });
});

app.use(router);

app.listen(PORT, () => {
  console.log(`server has been running on port ${PORT}`);
});
