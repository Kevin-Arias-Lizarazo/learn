export type Answer =
  | { kind: "mc"; selectedIndex: number }
  | { kind: "fill_blank"; selectedIndices: number[] }
  | { kind: "order_steps"; steps: string[] }
  | { kind: "predict_output"; output: string }
  | { kind: "write_code"; code: string };

export type AttemptPayload =
  | { kind: "mc"; selectedIndex: number }
  | { kind: "fill_blank"; selectedIndices: number[] }
  | { kind: "order_steps"; steps: string[] }
  | { kind: "predict_output"; output: string }
  | { kind: "write_code"; code: string };
