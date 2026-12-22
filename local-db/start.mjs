import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";
const db = await PGlite.create(process.env.PGDATA_DIR || "./.local-pg");
const server = new PGLiteSocketServer({ db, port: 55439, host: "127.0.0.1" });
await server.start();
console.log("Ready on localhost:55439");
for (const signal of ["SIGINT", "SIGTERM"])
  process.on(signal, async () => {
    await server.stop();
    await db.close();
    process.exit();
  });
