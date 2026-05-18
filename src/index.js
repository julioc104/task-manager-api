const app = require("./app");
require("dotenv").config()

const PORT = process.env.PORT || 3000; // how you access your environment variable in node


app.listen(PORT, () => {
  console.log(`Task manager API running on http:locathost:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
});
