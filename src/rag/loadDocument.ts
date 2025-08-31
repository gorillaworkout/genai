import {Document} from "@langchain/core/documents"
import { crawlLangchainDocsUrls } from "./crawlDocuments";
import { CheerioWebBaseLoader } from "@langchain/community/document_loaders/web/cheerio";
import cliProgress from "cli-progress";

const progressBar = new cliProgress.SingleBar({});
export async function loadDocument(): Promise<Document[]> {
    const langchainDocsUrls = await crawlLangchainDocsUrls();
    const rawDocuments: Document[] = [];

    console.log(`Starting document download. ${langchainDocsUrls.length} total documents.`);
    for (const url of langchainDocsUrls) {
        try {
            const loader = new CheerioWebBaseLoader(url);
            const docs = await loader.load();
            rawDocuments.push(...docs);
            progressBar.increment();
        } catch (error) {
            console.error(`Failed to load documents from ${url}:`, error);
        }
    }

    progressBar.stop();
    console.log(`${rawDocuments.length} documents loaded.`);
    return rawDocuments;
}
       
// const rawDocuments = await loadDocument();
// console.log(rawDocuments.slice(0,4));