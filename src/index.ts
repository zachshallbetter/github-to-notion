import { Client } from "@notionhq/client";
import dotenv from "dotenv";

dotenv.config();

async function main() {
  const notion = new Client({
    auth: process.env.NOTION_TOKEN,
  });

  const database = await notion.databases.retrieve({
    database_id: "FIXME",
  });
  if (!("data_sources" in database)) {
    throw new Error("Database response has no data sources");
  }

  const response = await notion.dataSources.query({
    data_source_id: database.data_sources[0].id,
  });

  console.log("Got response:", response);
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
