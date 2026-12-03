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


export function executeTool(toolName: string, args: unknown, allowedTools: string[]) {
  const tool = Object.entries(tools)
  .find(([name]) => name === toolName)?.[1]; // ele vai transformar o objeto em pares chaves {a, b}, buscando pelo primeiro nome, se não for encontrado, retornara undefined

  if (!tool) {
    return {
      success: false,
      error: {
        code: "TOOL_NOT_FOUND",
        message: "A ferramenta solicitada não foi encontrada"
      }
    }
  }

  if(!allowedTools.includes(toolName)) {
    return {
      success: false,
      error: {
        code: "TOOL_NOT_ALLOWED",
        message: "O uso da ferramenta solicitada não é autorizada"
      }
    }
  }

  const result = tool.parameters.safeParse(args)

  if(!result.success) {
    return {  
      success: false,
      error: {
        code: "INVALID_ARGUMENTS",
        message: "Os argumentos fornecidos são inválidos."
    }}
  }

  const {operation, a, b} = result.data

  const operationFunction = tool.operations[operation]

  if(typeof operationFunction !== "function") {
   return {
    success: false,
    error: {
      code: "OPERATION_NOT_FOUND",
      message: "A operação requisitada não existe."
    }
   }
  }

  try {
    const data = operationFunction(a, b)
    return {
      success: true,
      data
    }
  } catch (err) {
    return {
      success: false,
      error: {
        code: "EXECUTION_ERROR",
        message: err instanceof Error ? err.message : "Erro ao executar a operação."
      }
    }
  }
}