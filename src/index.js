require("dotenv").config();

const express = require("express");

const app = express();

app.use(express.json());

const pipelineRoutes = require("./routes/pipelineRoutes");
app.use("/api/pipeline", pipelineRoutes);

app.get("/", (req, res) => {
    res.send("Automated Outreach Pipeline Running");
});

const PORT = process.env.PORT || 3000;
app.get("/health", (req, res) => {
    res.json({
        status: "UP"
    });
});
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});