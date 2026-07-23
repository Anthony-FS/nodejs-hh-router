import { Router } from "express";

const accountRouter = Router();

accountRouter.get("/", (req, res) => {
  return res.send("View all accounts");
});

accountRouter.get("/:id", (req, res) => {
  return res.send("View an account by id");
});

accountRouter.post("/", (req, res) => {
  return res.send("Create an account");
});

accountRouter.put("/:id", (req, res) => {
  return res.send("Update an account by id");
});

accountRouter.delete("/:id", (req, res) => {
  return res.send("Delete an account by id");
});

export default accountRouter;