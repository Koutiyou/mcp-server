git branch -M main
git push -u origin mainconst express = require("express");
const app = express();

app.use(express.json());

// Endpoint MCP principal
app.post("/mcp", (req, res) => {
  res.json({
    tools: [
      {
        name: "say_hello",
        description: "Retourne un message personnalisé",
        input_schema: {
          type: "object",
          properties: {
            name: { type: "string" }
          },
          required: ["name"]
        }
      }
    ]
  });
});

// Endpoint d'exécution des tools
app.post("/execute", (req, res) => {
  const { tool, input } = req.body;

  if (tool === "say_hello") {
    return res.json({
      result: `Bonjour ${input.name} 👋`
    });
  }

  res.status(400).json({ error: "Tool inconnue" });
});

app.listen(3000, () => {
  console.log("MCP server running on port 3000");
});