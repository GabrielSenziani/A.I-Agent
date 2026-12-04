import "dotenv/config";
import { GoogleGenAI } from "@google/genai";
import { calculatorSchema } from "./tools/schemas.js";
import { output, z } from "zod";
import { executeTool } from "./tools/registry.js";

const apiKey = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL;

if (!apiKey || !model) {
  throw new Error("Configurações da API não encontradas.");
}

const ai = new GoogleGenAI({ apiKey });

async function main() {
  const calculatorDeclaration = {
    name: "calculator",
    description: "Realiza operações matemáticas básicas.",
    parametersJsonSchema: z.toJSONSchema(calculatorSchema)
};
  const userPrompt = "Quanto é 125 vezes 48?";

  const response = await ai.models.generateContent({
    model,
    contents: userPrompt,
    config: {
        tools: [
            {
                functionDeclarations: [
                    calculatorDeclaration
                ]
            }
        ]
    }
});
const originalContent = response.candidates?.[0]?.content

const functionCalls = response.functionCalls

  if (!functionCalls || functionCalls.length === 0) {
    console.log("O modelo não encontrou a ferramenta solicitada")
    return
  }

   const functionCall = functionCalls[0]

   if (!functionCall) {
    console.log("Nenhuma chamada encontrada.");
    return;
}

  if (!functionCall.name || !functionCall.args) {
    console.log("A chamada de ferramenta está incompleta.");
    return;
}

  const allowedTools = ["calculator"];

  const result = executeTool(functionCall.name, functionCall.args, allowedTools)

  const contents = [ {
    role: "user",
    parts: [{ text: userPrompt }]
  },
  {
    role: "model",
    parts: originalContent?.parts},
    {
    role: "user",
    parts: [
      {
      functionResponse: {
        name: functionCall.name,
        response: { 
          output: result
         }
        }
      }   
     ]
    },
]

const finalResponse = await ai.models.generateContent({
  model,
  contents,
  config: {
    tools: [{
      functionDeclarations: [
        calculatorDeclaration
      ]
    }]
  }
})


console.log(finalResponse.text);
  }

main();
