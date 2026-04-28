import { createApp } from "./app.mjs";

const port = Number(process.env.PORT || 3001);
const app = createApp();

app.listen(port, "0.0.0.0", () => {
  console.log(`Express backend listening on port ${port}`);
});
