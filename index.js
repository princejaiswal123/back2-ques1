const express = require('express');
 const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes')

 const app = express();
const PORT = process.env.PORT || 3000
app.use(express.json());
connectDB()
app.use('/tasks', taskRoutes)
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})