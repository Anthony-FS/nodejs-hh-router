import { Router } from "express";
import bodyParser from "body-parser";

const accountsRouter = Router();

accountsRouter.get("/", (req, res) => {
    res.send("View all accounts");
  });
  
accountsRouter.get("/:id", (req, res) => {
    res.send("View an account by id");
  });
  
accountsRouter.post("/", (req, res) => {
    res.send("Create an account");
  });
  
accountsRouter.put("/:id", (req, res) => {
    res.send("Update an account by id");
  });
  
accountsRouter.delete("/:id", (req, res) => {
    res.send("Delete an account by id");
  });

export default accountsRouter;