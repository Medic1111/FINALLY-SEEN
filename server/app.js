const app = require("./index");
const PORT = process.env.PORT || 3002;

app.listen(PORT, (err) =>
  err ? console.error(err) : console.log(`Server Spinning on port ${PORT}`)
);
