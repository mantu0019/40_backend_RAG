import dotenv from "dotenv";
dotenv.config();

import { PDFParse } from "pdf-parse";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { MistralAIEmbeddings } from "@langchain/mistralai";
import fs from "fs";
import { Pinecone } from "@pinecone-database/pinecone";
import { json, text } from "stream/consumers";
const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
const index = pc.index("cohort-rag");

// let dataBuffer = fs.readFileSync("./story.pdf");
// const parser = new PDFParse({
//   data: dataBuffer,
// });

// const data = await parser.getText();

const embeddings = new MistralAIEmbeddings({
  apiKey: process.env.MISTRAL_API_KEY,
  model: "mistral-embed",
});

// const splitter = new RecursiveCharacterTextSplitter({
//   chunkSize: 1000,
//   chunkOverlap: 0,
// });

// const chunks = await splitter.splitText(data.text);

// const docs = await Promise.all(
//   chunks.map(async (chunks) => {
//     const embedding = await embeddings.embedQuery(chunks);

//     return {
//       text: chunks,
//       embedding,
//     };
//   }),
// );

// console.log(docs);

// const result = await index.upsert({
//   records: docs.map((doc, i) => ({
//     id: `doc-${i}`,
//     values: doc.embedding,
//     metadata: {
//       text: doc.text,
//     },
//   })),
// });

// console.log(result)

const querryEmbedding =  await embeddings.embedQuery("the reality of office life of corporate job in arav case")
     

const result = await index.query({
  vector:querryEmbedding,
  topK:2,
  includeMetadata:true
})

console.log(
JSON.stringify(result))