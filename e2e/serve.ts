import { serveSite } from "./static-server.ts";

const port = Number(process.env.PORT ?? 4173);
await serveSite(port);
console.log(`serving .output/public on http://127.0.0.1:${port}`);
