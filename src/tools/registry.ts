import { add, subtraction, multiply, divide } from "./calculator.js";
import { calculatorSchema } from "./schemas.js";

const tools = {
    calculator: {
        description: "Realiza operações matemáticas básicas (adição, subtração, multiplicação e divisão) entre dois números. Utilize esta ferramenta quando o usuário solicitar um cálculo matemático.",
        parameters: calculatorSchema,
        operations: {
        add,
        subtraction,
        multiply,
        divide
     }
    }
}


export function executeTool(toolName: keyof typeof tools, args: unknown) {
  const tool = tools[toolName]

  if (!tool) {
    throw new Error(`Ferramenta "${String(toolName)}" não encontrada`)
  }

  const result = tool.parameters.safeParse(args)

  if(!result.success) {
    console.log(result.error.issues)
    return
  }

  const {operation, a, b} = result.data

  const operationFunction = tool.operations[operation]

  if(typeof operationFunction !== "function") {
   throw new Error("A operação requisitada não existe")
  }

  return operationFunction(a, b)
}