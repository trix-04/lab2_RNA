const express = require("express");
const fs = require("fs").promises;
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send(`
    <h1>CPAN212 Lab 2: Async Programming</h1>
    <p>Select an option:</p>
    <ul>
      <li><a href="/callback">/callback</a></li>
      <li><a href="/promise">/promise</a></li>
      <li><a href="/async">/async</a></li>
      <li><a href="/file">/file</a></li>
      <li><a href="/chain">/chain</a></li>
    </ul>
  `);
});

app.get("/callback", (req, res) => {
  setTimeout(() => {
    res.json({ id: 1, name: "Trish" });
  }, 1000);
});


app.get("/promise", (req, res) => {
  new Promise((resolve) => {
    setTimeout(() => resolve({ id: 2, name: "Trish" }), 1000);
  })
    .then((data) => res.json(data))
    .catch(() => res.status(500).json({ error: "Error in promise." }));
});


app.get("/async", async (req, res) => {
  try {
    const data = await new Promise((resolve) => {
      setTimeout(() => resolve({ id: 3, name: "Trish" }), 1000);
    });
    res.json(data);
  } catch {
    res.status(500).json({ error: "Error in async/await." });
  }
});

app.get("/file", async (req, res) => {
  try {
    const content = await fs.readFile("sample.txt", "utf8");
    res.json({ content });
  } catch {
    res.status(500).json({ error: "Error reading file." });
  }
});

function simulateDelay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

app.get("/chain", async (req, res) => {
  try {
    await simulateDelay(500);
    const step1 = "Login complete";

    await simulateDelay(500);
    const step2 = "Fetched user data";

    await simulateDelay(500);
    const step3 = "Rendered UI";

    res.json({ steps: [step1, step2, step3] });
  } catch {
    res.status(500).json({ error: "Error in chain." });
  }
});


app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
