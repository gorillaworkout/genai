import { PromptTemplate } from "@langchain/core/prompts"
import { ChatOpenAI } from "@langchain/openai";
import dotenv from "dotenv";
import { Chat } from "openai/resources";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { LLMChain } from "langchain/chains";
import { RunnableSequence } from "@langchain/core/runnables";

dotenv.config();

await personalisedPitch("Generative AI", "Javascript Developer", 100);

async function personalisedPitch(
    course: string,
    role: string,
    wordLimit: number
) {

    const promptTemplate = new PromptTemplate({
        template: "Describe in importance of learning {course} for a {role}. limit the output to {wordLimit} words.",
        inputVariables: ["course", "role", "wordLimit"],
    })

    const formattedPrompt = await promptTemplate.format({
        course: "Generative AI",
        role: "Javascript Developer",
        wordLimit: 100,
    })

    console.log(formattedPrompt, "Formatted Prompt");

    const llm = new ChatOpenAI({
        model: "gpt-3.5-turbo",
        apiKey: process.env.API_KEY,
        maxTokens: 150,
        topP:0
        // temperature: 1
    });
    
    const outputParser = new StringOutputParser();

    // option 1
    // const legacyLlmChain = new LLMChain({
    //     prompt: promptTemplate,
    //     llm,
    //     outputParser,
    // })
    // const answer = await legacyLlmChain.invoke({
    //     course,
    //     role,
    //     wordLimit
    // })

    // console.log(answer, "Answer from legacy LLM chain");
    // end of option 1


    // option 2 - LCEL chain

    // const lcelChain = promptTemplate.pipe(llm).pipe(outputParser)

    const lcelChain = RunnableSequence.from ([
        promptTemplate,
        llm,
        outputParser
    ])

    const lcelResponse = await lcelChain.invoke({
        course,
        role,
        wordLimit
    })
    console.log(lcelResponse, "Answer from LCEL chain");
    // end of option 2

}
//  const llm = new ChatOpenAI();