import { describe, expect, it } from "vitest";
import { change, FLORERO } from "./windowExercises.js";
import { checkAllTests, checkProject, DeveloperGoRequest, MaterialPack, Path, ProjectCodeRequest } from "../src/index.js";

const project = {
  id: "p1",
  stageId: "b",
  title: "Suma",
  statement: ["Leé un número.", "Mostrá los números del 1 a ese."],
  mustUse: ["PARA"],
  avoid: ["MIENTRAS"],
  tests: [
    { inputs: ["2"], output: ["1", "2"] },
    { inputs: ["0"], output: [] }
  ],
  solution: ["INICIO", "  LEER n", "  PARA i <- 1 HASTA n HACER", "    ESCRIBIR i", "  FIN PARA", "FIN"],
  requires: ["de-a", "de-b"]
};

/** Three sections: `b` needs `a`, and `c` is apart. Each teaches `de-<id>`. */
const path = (...projects: object[]) => ({
  id: "p",
  title: "p",
  version: "1.0.0",
  stages: [["a"], ["b", "a"], ["c"]].map(([id, ...dependsOn]) => ({
    id,
    title: id,
    description: "d",
    dependsOn,
    topics: [
      {
        id: `t-${id}`,
        title: "t",
        description: "d",
        lessons: [
          {
            id: `l-${id}`,
            title: "l",
            summary: "s",
            difficulty: 1,
            cards: [{ title: "c", text: "x", teaches: [`de-${id}`] }],
            exercises: [
              { kind: "mc", id: `e-${id}`, prompt: "p", options: ["a", "b"], correctIndex: 0, explanation: "e", concept: `de-${id}`, requires: [] }
            ]
          }
        ]
      }
    ]
  })),
  projects
});
const messages = (value: object) =>
  Path.safeParse(value)
    .error?.issues.map((issue) => issue.message)
    .join("\n");

describe("projects of the material", () => {
  it("are optional, also in a pack from before them", () => {
    const { projects: _projects, ...before } = path();
    expect(Path.parse(before).projects).toEqual([]);
    expect(MaterialPack.parse({ format: 1, version: "1.0.0", path: before, scenes: {} }).path.projects).toEqual([]);
  });

  it("can be any number in a section and stay as authored", () => {
    const { mustUse: _mustUse, avoid: _avoid, ...bare } = { ...project, id: "p2" };
    const longest = { ...project, id: "p3", stageId: "a", requires: ["de-a"], solution: [...project.solution, ...Array(54).fill("")] };
    expect(Path.parse(path(project, bare, longest)).projects).toEqual([project, bare, longest]);
  });

  const wrong: [name: string, projects: object[], message: RegExp][] = [
    ["a repeated id", [project, project], /p1/],
    ["the id of a phase", [{ ...project, id: "l-c" }], /l-c/],
    ["the id of an exercise", [{ ...project, id: "e-a" }], /e-a/],
    ["a section that does not exist", [{ ...project, stageId: "z" }], /p1.*z/],
    ["a solution that fails", [{ ...project, solution: ["INICIO", "FIN"] }], /p1.*solution/],
    ["a solution wrong only for the last data", [{ ...project, tests: [...project.tests, { inputs: ["1"], output: ["2"] }] }], /p1.*"inputs":\["1"\]/],
    ["a solution without a word it asks for", [{ ...project, mustUse: ["SI"] }], /p1.*missing.*SI/],
    ["a solution with a word it forbids", [{ ...project, avoid: ["PARA"] }], /p1.*forbidden.*PARA/],
    [
      "an empty program that is already right",
      [{ ...project, mustUse: undefined, solution: ["INICIO", "FIN"], tests: Array(2).fill({ inputs: [], output: [] }) }],
      /p1.*empty/
    ],
    ["a concept of a section it does not need", [{ ...project, requires: ["de-c"] }], /p1.*de-c/],
    ["a concept nobody teaches", [{ ...project, requires: ["nada"] }], /p1.*nada/],
    ["a solution of 61 lines", [{ ...project, solution: [...project.solution, ...Array(55).fill("")] }], /60/],
    ["one test", [{ ...project, tests: project.tests.slice(0, 1) }], /2/],
    ["seven tests", [{ ...project, tests: Array(7).fill(project.tests[0]) }], /6/],
    ["no statement", [{ ...project, statement: [] }], /1/]
  ];
  it.each(wrong)("refuses %s", (_name, projects, message) => {
    expect(messages(path(...projects))).toMatch(message);
    expect(MaterialPack.safeParse({ format: 1, version: "1.0.0", path: path(...projects), scenes: {} }).success).toBe(false);
  });
});

describe("checking every test of a project", () => {
  const lines = (...body: string[]) => ["INICIO", "LEER n", ...body, "FIN"];
  const tests = ["1", "2", "3"].map((n) => ({ inputs: [n], output: [n] }));

  it("counts all the ones that pass and tells the first that does not", () => {
    expect(checkAllTests(lines("ESCRIBIR n"), { tests })).toEqual({ correct: true, passed: 3, total: 3 });
    expect(checkAllTests(lines("SI n == 2 ENTONCES", "ESCRIBIR 0", "SI NO", "ESCRIBIR n", "FIN SI"), { tests })).toEqual({
      correct: false,
      passed: 2,
      total: 3,
      failure: { inputs: ["2"], expected: ["2"], got: ["0"] }
    });
    expect(checkAllTests(lines("ESCRIBIR 6 / (n - 1)"), { tests })).toMatchObject({ passed: 1, failure: { line: 3 } });
    expect(checkAllTests(["INICIO", "FIN"], { tests })).toMatchObject({ correct: false, passed: 0, total: 3 });
  });

  it("is wrong with every test right when the words are not", () => {
    const right = lines("ESCRIBIR n");
    expect(checkAllTests(right, { tests, mustUse: ["PARA"] })).toEqual({ correct: false, passed: 3, total: 3, failure: { missing: "PARA" } });
    expect(checkAllTests(right, { tests, avoid: ["ESCRIBIR"] })).toEqual({ correct: false, passed: 3, total: 3, failure: { forbidden: "ESCRIBIR" } });
    // What the program does comes first.
    expect(checkAllTests(lines("ESCRIBIR 1"), { tests, mustUse: ["PARA"] })).toMatchObject({ passed: 1, failure: { got: ["1"] } });
  });
});

describe("a project with a window", () => {
  const { solution, scenes } = FLORERO;
  const [both] = scenes;
  const cat = { steps: both!.steps.slice(2) };
  const { tests: _tests, mustUse: _mustUse, avoid: _avoid, ...bare } = project;
  const window = { ...bare, solution, scenes: [both, cat] };

  it("has scenes in the place of its tests, never both", () => {
    expect(Path.parse(path(window)).projects).toEqual([window]);
    expect(messages(path({ ...window, tests: project.tests }))).toMatch(/p1.*one of the two/);
    expect(messages(path({ ...window, solution: change(solution, '"Fue el "', '"No fue el "') }))).toMatch(/p1.*solution is not right/);
  });

  it("counts the scenes that go right and tells which one fails first", () => {
    const rules = { scenes: [cat, both!, cat] };
    expect(checkProject(solution, rules)).toEqual({ correct: true, passed: 3, total: 3 });
    const onlyCat = change(solution, 'perro.cuando("tocar", acusar)', "");
    expect(checkProject(onlyCat, rules)).toMatchObject({ correct: false, passed: 2, total: 3, failure: { scene: 2, step: 2 } });
    expect(checkProject(solution, { ...rules, mustUse: ["PARA"] })).toEqual({ correct: false, passed: 3, total: 3, failure: { missing: "PARA" } });
  });

  it("shares the time of one run between its scenes", () => {
    const slow = change(solution, "FIN FUNCION", "  PARA i <- 1 HASTA 5000 HACER\n  FIN PARA\nFIN FUNCION");
    const clock = (each: number) => {
      let now = 0;
      return () => (now += each);
    };
    const rules = { scenes: Array(6).fill(cat) };
    expect(checkProject(slow, { scenes: [cat] }, clock(10)).correct).toBe(true);
    expect(checkProject(slow, rules, clock(0)).correct).toBe(true);
    const late = checkProject(slow, rules, clock(10));
    expect(late.passed).toBeLessThan(6);
    expect(late.failure).toMatchObject({ message: expect.stringMatching(/no termina/) });
  });
});

describe("requests", () => {
  it("keeps any text of up to 8,000 characters", () => {
    for (const code of ["", "no es un programa", "\n".repeat(8000)]) expect(ProjectCodeRequest.parse({ code })).toEqual({ code });
    for (const code of ["a".repeat(8001), 7, null, undefined]) expect(ProjectCodeRequest.safeParse({ code }).success).toBe(false);
  });

  it("goes to a level or to the end of a section", () => {
    expect(DeveloperGoRequest.parse({ lessonId: "l" })).toEqual({ lessonId: "l" });
    expect(DeveloperGoRequest.parse({ stageId: "s" })).toEqual({ stageId: "s" });
    expect(DeveloperGoRequest.safeParse({}).success).toBe(false);
  });
});
