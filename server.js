
app.post("/mcp", (req, res) => {
  res.json({
    tools: [
      {
        name: "say_hello",
        description: "Dire bonjour à quelqu’un",
        input_schema: {
          type: "object",
          properties: {
            name: { type: "string" }
          },
          required: ["name"]
        }
      },
      {
        name: "calculate",
        description: "Faire un calcul simple",
        input_schema: {
          type: "object",
          properties: {
            expression: { type: "string" }
          },
          required: ["expression"]
        }
      }
    ]
  });
});

app.post("/execute", (req, res) => {
  const { tool, input } = req.body;

  if (tool === "say_hello") {
    return res.json({ result: `Bonjour ${input.name} 👋` });
  }

  if (tool === "calculate") {
    try {
      const result = eval(input.expression);
      return res.json({ result });
    } catch {
      return res.json({ result: "Erreur de calcul" });
    }
  }

  res.status(400).json({ error: "Tool inconnue" });
});