require('dotenv').config();
const morgan = require('morgan');
const express = require('express');
const cors = require('cors');
const db = require("./db/index");


const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// API DOCUMENTATION
app.get('/', (req, res) => {
    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Simple CRUD API</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; line-height: 1.6; color: #333; }
        h1 { color: #2c3e50; border-bottom: 2px solid #eee; padding-bottom: 10px; }
        h2 { color: #34495e; margin-top: 30px; }
        code { background: #f4f4f4; padding: 2px 5px; border-radius: 4px; font-family: 'Courier New', Courier, monospace; }
        pre { background: #f8f9fa; padding: 15px; border-radius: 5px; overflow-x: auto; border: 1px solid #e9ecef; }
        .endpoint { margin-bottom: 20px; padding: 15px; border: 1px solid #ddd; border-radius: 5px; }
        .method { font-weight: bold; padding: 2px 6px; border-radius: 4px; color: white; display: inline-block; min-width: 50px; text-align: center; }
        .get { background-color: #61affe; }
        .post { background-color: #49cc90; }
        .footer { margin-top: 50px; font-size: 0.9em; color: #7f8c8d; text-align: center; border-top: 1px solid #eee; padding-top: 20px; }
    </style>
</head>
<body>
    <header>
        <h1>🎨 Simple CRUD API</h1>
        <p>Welcome to the Simple CRUD API. Use the following endpoints to manage student data.</p>
    </header>

    <main>
        <h2>Available Endpoints</h2>

        <div class="endpoint">
            <h3><span class="method get">GET</span> <code>/student</code></h3>
            <p>Retrieve a list of all students.</p>
            <h4>Response Example:</h4>
<pre>{
  "status": "success",
  "results": 2,
  "data": {
    "allemployee": [
      { "id": 1, "name": "John Doe", "regd": "Developer", "dept": 50000 },
      ...
    ]
  }
}</pre>
        </div>

        <div class="endpoint">
            <h3><span class="method post">POST</span> <code>/student</code></h3>
            <p>Add a new student record.</p>
            <h4>Request Body:</h4>
            <p><small>Note: <code>designation</code> maps to 'regd' and <code>salary</code> maps to 'dept' in the database.</small></p>
<pre>{
  "name": "Jane Smith",
  "designation": "Manager",
  "salary": 75000
}</pre>
            <h4>Response Example:</h4>
<pre>{
  "status": "success",
  "data": {
    "employee": { ... }
  }
}</pre>
        </div>
    </main>

    <footer class="footer">
        <p>API Documentation &copy; ${new Date().getFullYear()}</p>
    </footer>
</body>
</html>
    `);
});

// INSERT A NEW EMPLOYEE DATA
app.post('/student', async (req, res) => {
    console.log(req.body);
    try {
        const { name, designation, salary } = req.body;
        const results = await db.query(
            "INSERT INTO student (name, regd, dept) VALUES ($1, $2, $3) returning *",
            [name, designation, salary]
        );
        console.log(results);
        res.status(201).json({
            status: "success",
            data: {
                employee: results.rows[0],
            },
        });
    } catch (err) {
        console.log(err);
    }
});

// GET ALL EMPLOYEE DATA
app.get('/student', async (req, res) => {
    try {
        const employeedata = await db.query(
            "SELECT * FROM student;"
        );
        res.status(200).json({
            status: "success",
            results: employeedata.rows.length,
            data: {
                allemployee: employeedata.rows,
            },
        });
    } catch (err) {
        console.log(err);
    } 
});



// // TEST CASE - 3 EMPLOYEE CAN UPDATE THEIR DETAILS, AND VIEW THEIR UPDATED DETAILS
// app.put("/employeeUpd/:id", async (req, res) => {
//     console.log(req.body);
//     try {
//         const results = await db.query(
//             "UPDATE employee SET name = $1, designation = $2, salary = $3 where id = $4 returning *",
//             [req.body.name, req.body.designation, req.body.salary, req.params.id]
//         );
  
//       res.status(200).json({
//         status: "success",
//         data: {
//           employee: results.rows[0],
//         },
//       });
//     } catch (err) {
//       console.log(err);
//     }
//     console.log(req.params.id);
//     console.log(req.body);
//   });


  // // GET A SINGLE EMPLOYEE
  // app.get("/employeeDetails/:id", async (req, res) => {
  //   console.log(req.params.id);
  
  //   try {
  //     const employee = await db.query(
  //       "SELECT * FROM employee WHERE id = $1",
  //       [req.params.id]
  //     );
  
  //     res.status(200).json({
  //       status: "success",
  //       data: {
  //         employee: employee.rows[0]
          
  //       },
  //     });
  //   } catch (err) {
  //     console.log(err);
  //   }
  // });




// run express server
if (require.main === module) {
    const port = process.env.PORT || 4001;
    app.listen(port, () => {
        console.log(`app is running on port ${port}`);
    });
}

module.exports = app;