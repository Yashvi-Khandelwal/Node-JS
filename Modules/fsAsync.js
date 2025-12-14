const fs = require("fs");
const path = require("path");

const fileName = "fsAsync.txt";
const filePath = path.join(__dirname, fileName);

 fs.writeFile(filePath, "This is the initial Data", "utf-8", (err) => {
  if (err) console.error(err);
  else console.log("File has been Saved");
});

//read file

// fs.readFile(filePath, (err, data) => {
//   if (err) console.error(err);
//   else console.log(data.toString());
// });

// fs.readFile(filePath, "utf-8", (err, data) => {
//   if (err) console.error(err);
//   else console.log(data);
// });

//append

// fs.appendFile(filePath, "\nThis is the Updated Data", "utf-8", (err) => {
//   if (err) console.error(err);
//   else console.log("File has been Updated");
// });


//delete

// fs.unlink(filePath, (err) => {
//   if (err) console.error(err);
//   else console.log("File has been Deleted");
// });