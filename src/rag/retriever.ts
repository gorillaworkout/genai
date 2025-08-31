import { VectorStoreRetriever } from "@langchain/core/vectorstores";
import { Pinecone } from "@pinecone-database/pinecone";
import {PineconeStore} from '@langchain/pinecone';
import  {OpenAIEmbeddings} from '@langchain/openai';
import dotenv from "dotenv";

dotenv.config();

console.log(process.env.PINECONE_API_KEY, 'pinecone api key');

export async function createRetriever(): Promise<VectorStoreRetriever> {
    const embeddingLLM = new OpenAIEmbeddings({
        model: "text-embedding-3-small",
        apiKey: process.env.API_KEY as string,
    });
    
    const pinecone = new Pinecone({
        apiKey: process.env.PINECONE_API_KEY as string,
    });
    
    const pineconeIndex = pinecone.index("langchain-docs");

    const vectorStore = await PineconeStore.fromExistingIndex(embeddingLLM, {
        pineconeIndex,
    });
    
    return vectorStore.asRetriever();
}

//test code

// const retriever = await createRetriever();

// const context = await retriever.invoke("What is Langchain?");

// console.log(context, "CONTEXT ANSWER");