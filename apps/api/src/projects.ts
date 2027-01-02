import type { FastifyInstance, FastifyReply, FastifyRequest, RouteShorthandOptions } from "fastify";
import {
  checkProject,
  programLines,
  PROJECT_XP,
  ProjectCodeRequest,
  RunRequest,
  runPseudocode,
  type MaterialPath,
  type Project,
  type ProjectCheckResponse,
  type ProjectResponse,
  type ProjectSummary
} from "@learn/shared";
import type { Db } from "./db.js";
import { addXp, getXp, openedIds, touchStreak, USER } from "./learning.js";

/** A body that cannot be read or is too big is not a program either. */
export const codeRoute: RouteShorthandOptions = {
  errorHandler: (error, _req, reply) =>
    error.statusCode ? reply.code(400).send({ error: "invalid code" }) : reply.send(error)
};

interface Saved {
  code: string;
  completed: boolean;
}

/** What was written, by project; also of the ones that the material no longer has. */
function savedProjects(db: Db): Map<string, Saved> {
  const rows = db.prepare("SELECT project_id, code, completed_at FROM projects WHERE user_id = ?").all(USER) as {
    project_id: string;
    code: string;
    completed_at: string | null;
  }[];
  return new Map(rows.map((row) => [row.project_id, { code: row.code, completed: row.completed_at !== null }]));
}

/** `rememberOpened` runs whenever a section can be finished, so nothing else opens a project. */
const isOpen = (db: Db, projectId: string) => openedIds(db).has(`project:${projectId}`);

function listProjects(db: Db, path: MaterialPath): ProjectSummary[] {
  const [saved, opened] = [savedProjects(db), openedIds(db)];
  return path.stages.flatMap((stage) =>
    path.projects
      .filter((project) => project.stageId === stage.id)
      .map(({ id, title }) => {
        const { code = "", completed = false } = saved.get(id) ?? {};
        return {
          id,
          title,
          stageId: stage.id,
          stageTitle: stage.title,
          unlocked: opened.has(`project:${id}`),
          started: completed || code.trim() !== "",
          completed
        };
      })
  );
}

function showProject(db: Db, path: MaterialPath, project: Project): ProjectResponse {
  const { id, title, stageId, statement, mustUse, avoid, tests, scenes, solution, ending } = project;
  const { code = "", completed = false } = savedProjects(db).get(id) ?? {};
  return {
    id,
    title,
    stageTitle: path.stages.find((stage) => stage.id === stageId)!.title,
    statement,
    ...(mustUse && { mustUse }),
    ...(avoid && { avoid }),
    example: (scenes ?? tests)![0]!,
    code,
    completed,
    ...(completed && { solution, ending })
  };
}

function saveCode(db: Db, projectId: string, code: string): void {
  db.prepare(
    `INSERT INTO projects (user_id, project_id, code) VALUES (?, ?, ?)
     ON CONFLICT(user_id, project_id) DO UPDATE SET code = excluded.code`
  ).run(USER, projectId, code);
}

/** Saves the text and checks it; only the first right one gives XP and counts for the streak. */
function deliver(db: Db, project: Project, code: string, now: Date): ProjectCheckResponse {
  const result = checkProject(programLines(code), project);
  return db.transaction(() => {
    saveCode(db, project.id, code);
    const first =
      result.correct &&
      db
        .prepare("UPDATE projects SET completed_at = ? WHERE user_id = ? AND project_id = ? AND completed_at IS NULL")
        .run(now.toISOString(), USER, project.id).changes === 1;
    if (first) {
      addXp(db, PROJECT_XP);
      touchStreak(db, now);
    }
    const { completed } = savedProjects(db).get(project.id)!;
    return {
      ...result,
      xpEarned: first ? PROJECT_XP : 0,
      xp: getXp(db),
      ...(completed && { solution: project.solution, ending: project.ending })
    };
  })();
}

export function addProjectRoutes(
  app: FastifyInstance,
  progress: { readonly db: Db },
  material: { readonly path: MaterialPath }
): void {
  /** The project of the address, or undefined after refusing it. */
  function openProject(req: FastifyRequest, reply: FastifyReply): Project | undefined {
    const { id } = req.params as { id: string };
    const project = material.path.projects.find((item) => item.id === id);
    if (!project) reply.code(404).send({ error: "project not found" });
    else if (!isOpen(progress.db, id)) reply.code(403).send({ error: "project locked" });
    else return project;
    return undefined;
  }

  app.get("/projects", async () => ({ projects: listProjects(progress.db, material.path) }));

  app.get("/projects/:id", async (req, reply) => {
    const project = openProject(req, reply);
    return project ? showProject(progress.db, material.path, project) : reply;
  });

  app.put("/projects/:id/code", codeRoute, async (req, reply) => {
    const project = openProject(req, reply);
    if (!project) return reply;
    const body = ProjectCodeRequest.safeParse(req.body);
    if (!body.success) return reply.code(400).send({ error: "invalid code" });
    saveCode(progress.db, project.id, body.data.code);
    return { ok: true };
  });

  app.post("/projects/:id/run", codeRoute, async (req, reply) => {
    const project = openProject(req, reply);
    if (!project) return reply;
    // One with scenes opens a window, and that is played where it is seen.
    if (!project.tests) return reply.code(400).send({ error: "runs in the device" });
    const body = RunRequest.safeParse(req.body);
    if (!body.success) return reply.code(400).send({ error: "invalid code" });
    return runPseudocode(programLines(body.data.code), project.tests[0]!.inputs);
  });

  app.post("/projects/:id/check", codeRoute, async (req, reply) => {
    const project = openProject(req, reply);
    if (!project) return reply;
    const body = ProjectCodeRequest.safeParse(req.body);
    if (!body.success) return reply.code(400).send({ error: "invalid code" });
    return deliver(progress.db, project, body.data.code, new Date());
  });
}
