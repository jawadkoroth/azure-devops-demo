const express = require('express');
const app = express();
app.get('/', (_, res) => res.send("🚀 Azure Deployment Success"));
app.listen(3000, () => console.log("Server running"));
