import z from "zod";

export const calculatorSchema = z.object({
    operation: z.enum(["add", "subtraction", "multiply", "divide"]),
    a: z.number(),
    b: z.number()
}).strict()

export type CalculatorArgs = z.infer<typeof calculatorSchema>;