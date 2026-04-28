# CIS 285 Final Exam

Full-stack dev container project with a Next.js frontend and an Express.js backend.

## Run locally

```bash
npm install
npm run dev
```

Open the Next.js frontend on port 3000. When the Express backend on port 3001 responds correctly, the page displays:

```text
CIS 285 Final Exam
```

## Dev container

Open the repository in VS Code and run **Dev Containers: Clone Repository in Container Volume**. Choose the repository and rebuild the container. The container is based on the Default Linux Universal Image and forwards ports 3000 and 3001.
