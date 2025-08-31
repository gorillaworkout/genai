import dotenv from "dotenv";
import { loadDocument } from "./loadDocument";
import { splitDocuments } from "./splitDocuments";
import { OpenAIEmbeddings } from '@langchain/openai';
import { Pinecone } from "@pinecone-database/pinecone";
import { PineconeStore } from '@langchain/pinecone';
import cliProgress from "cli-progress";
dotenv.config();
console.log(process.env.PINECONE_API_KEY, 'pinecone api key');
const rawDocuments = await loadDocument();
const chunkedDocuments = await splitDocuments(rawDocuments);
const embeddingLLM = new OpenAIEmbeddings({
    model: "text-embedding-3-small",
    apiKey: process.env.API_KEY,
});
const pinecone = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
});
const pineconeIndex = pinecone.index("langchain-docs");
console.log("Starting Vectorization...");
const progressBar = new cliProgress.SingleBar({});
progressBar.start(chunkedDocuments.length, 0);
for (let i = 0; i < chunkedDocuments.length; i = i + 100) {
    const batch = chunkedDocuments.slice(i, i + 100);
    await PineconeStore.fromDocuments(batch, embeddingLLM, {
        pineconeIndex,
    });
    progressBar.increment(batch.length);
}
progressBar.stop();
console.log("Chunked documents stored in pinecone.");
//# sourceMappingURL=vectorization.js.map