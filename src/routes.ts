import {
  Router,
  type NextFunction,
  type Request,
  type Response,
} from "express";

const router = Router();
const tasks = ["Estudar Node.js", "Estudar TypeScript"];

router.use((req: Request, res: Response, next: NextFunction) => {
  console.log("Passou pelo middleware global!!");

  return next();
});

// Middleware checar se tarefa foi enviada (request body)
const checkTask = (req: Request, res: Response, next: NextFunction) => {
  if (!req.body.task) {
    return res.status(400).json({ error: "Invalid name / Missing name" });
  }

  return next();
};

// Middleware checar se index da tarefa foi enviado (request body)
const checkTaskIndex = (req: Request, res: Response, next: NextFunction) => {
  const task = tasks[Number(req.params.index)];

  if (!task) {
    return res.status(400).json({ error: "Task not found" });
  }

  return next();
};

// Rota: Listar TODAS as tarefas
router.get("/tasks", (req: Request, res: Response) => {
  res.json({ tasks });
});

// Rota: Listar UMA tarefa específica (pela sua posição)
router.get("/tasks/:index", checkTaskIndex, (req: Request, res: Response) => {
  const { index } = req.params;

  res.json({ task: tasks[Number(index)] });
});

// Rota: CRIAR nova tarefa
router.post("/task", checkTask, (req: Request, res: Response) => {
  const { task } = req.body;

  tasks.push(task);

  res.status(201).json({ message: "Task successfully created!", tasks });
});

// Rota: ATUALIZAR tarefa existente
router.put(
  "/task/:index",
  checkTask,
  checkTaskIndex,
  (req: Request, res: Response) => {
    const { index } = req.params;
    const { task } = req.body;

    tasks[Number(index)] = task;
    res.status(200).json({ message: "Task successfully updated", tasks });
  }
);

// Rota: DELETAR tarefa existente
router.delete("/task/:index", checkTaskIndex, (req: Request, res: Response) => {
  const { index } = req.params;

  if (!index) {
    res.status(400).json({ error: "Error on deleted task." });
    return;
  }
  if (Number(index) > tasks.length - 1) {
    res.status(400).json({ error: "This task not exists" });
    return;
  }

  tasks.splice(Number(index), 1);
  res.status(200).json({ message: "Task succesfully deleted", tasks });
});

export { router };

/*
 * -> Middleware <-
 * => Fica no meio, entre a requisição (request) e a resposta (response).
 * => Permite fazer verificações entre as comunicações.
 * => Validação de Token JWT, Permissões, Hash de senhas, Sessão, etc.
 */
