///////////////Part1 (Q1)////////////////////

function logPathInfo() {
  console.log({ File: __filename, Dir: __dirname });
}
logPathInfo();



///////////////Q2////////////////////

const path = require("path");

function getFileName(filePath) {
  return path.basename(filePath);
}
console.log(getFileName("/user/files/report.pdf"));




///////////////Q3////////////////////

function buildPath(obj) {
  return path.format({ dir: obj.dir, name: obj.name, ext: obj.ext });
}
console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));




///////////////Q4////////////////////

function getExtension(filePath) {
  return path.extname(filePath);
}
console.log(getExtension("/docs/readme.md"));



///////////////Q5////////////////////

function parsePath(filePath) {
  const parsed = path.parse(filePath);
  return { Name: parsed.name, Ext: parsed.ext };
}
console.log(parsePath("/home/app/main.js"));



///////////////Q6////////////////////

function isAbsolutePath(filePath) {
  return path.isAbsolute(filePath);
}
console.log(isAbsolutePath("/home/user/file.txt"));



///////////////Q7////////////////////

function joinSegments(...segments) {
  return path.join(...segments);
}
console.log(joinSegments("src", "components", "App.js"));



///////////////Q8////////////////////

function resolvePath(relativePath) {
  return path.resolve(relativePath);
}
console.log(resolvePath("./index.js"));


///////////////Q9////////////////////

function joinTwoPaths(p1, p2) {
  return path.join(p1, p2);
}
console.log(joinTwoPaths("/folder1", "folder2/file.txt"));



///////////////Q10////////////////////

const fs = require("fs");

function deleteFileAsync(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) return console.log(err.message);
    console.log(`The ${path.basename(filePath)} is deleted.`);
  });
}
deleteFileAsync("/path/to/file.txt");


///////////////Q11////////////////////

function createFolderSync(folderPath) {
  try {
    fs.mkdirSync(folderPath);
    console.log("Success");
  } catch (err) {
    console.log(err.message);
  }
}
createFolderSync("./newFolder");


///////////////Q12////////////////////

const EventEmitter = require("events");
const emitter = new EventEmitter();

emitter.on("start", () => {
  console.log("Welcome event triggered!");
});
emitter.emit("start");


///////////////Q13////////////////////

emitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});
emitter.emit("login", "Ahmed");


///////////////Q14////////////////////

function readFileSyncLog(filePath) {
  const content = fs.readFileSync(filePath, "utf8");
  console.log(content);
}
readFileSyncLog("./notes.txt");


///////////////Q15////////////////////

function writeFileAsync(filePath, content) {
  fs.writeFile(filePath, content, (err) => {
    if (err) return console.log(err.message);
    console.log("File written successfully.");
  });
}
writeFileAsync("./async.txt", "Async save");


///////////////Q16////////////////////

function pathExists(p) {
  return fs.existsSync(p);
}
console.log(pathExists("./notes.txt")); // true



///////////////Q17////////////////////

const os = require("os");

function getSystemInfo() {
  return { Platform: os.platform(), Arch: os.arch() };
}
console.log(getSystemInfo());


///////////////Q18////////////////////

function readInChunks(filePath) {
  const readable = fs.createReadStream(filePath);
  readable.on("data", (chunk) => {
    console.log(chunk);
  });
}
readInChunks("./big.txt");


///////////////Q19////////////////////

function copyFileWithStreams(source, dest) {
  const readable = fs.createReadStream(source);
  const writable = fs.createWriteStream(dest);
  readable.pipe(writable);
  writable.on("finish", () => console.log("File copied using streams"));
}
copyFileWithStreams("./source.txt", "./dest.txt");


///////////////Q20////////////////////

const zlib = require("zlib");
const { pipeline } = require("stream");

function compressFile(source, dest) {
  pipeline(
    fs.createReadStream(source),
    zlib.createGzip(),
    fs.createWriteStream(dest),
    (err) => {
      if (err) return console.log(err.message);
      console.log("File compressed successfully.");
    }
  );
}
compressFile("./data.txt", "./data.txt.gz");



/////////////////////Part2///////////////////////////////////

///////////////Q1////////////////////

const express = require("express");
const app = express();
app.use(express.json());
const USERS_FILE = path.join(__dirname, "users.json");

function readUsers() {
  return JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));
}
function writeUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

app.post("/user", (req, res) => {
  const users = readUsers();
  const { name, age, email } = req.body;

  const emailExists = users.some((user) => user.email === email);
  if (emailExists) {
    return res.json({ message: "Email already exists." });
  }

  const newUser = {
    id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
    name,
    age,
    email,
  };

  users.push(newUser);
  writeUsers(users);
  res.json({ message: "User added successfully." });
});



///////////////Q2////////////////////

app.patch("/user/:id", (req, res) => {
  const users = readUsers();
  const id = Number(req.params.id);
  const userIndex = users.findIndex((user) => user.id === id);

  if (userIndex === -1) {
    return res.json({ message: "User ID not found." });
  }

  const { name, age, email } = req.body;
  if (name !== undefined) users[userIndex].name = name;
  if (age !== undefined) users[userIndex].age = age;
  if (email !== undefined) users[userIndex].email = email;

  writeUsers(users);
  res.json({ message: "User age updated successfully." });
});



///////////////Q3////////////////////

app.delete("/user/:id", (req, res) => {
  const users = readUsers();
  const id = Number(req.params.id);
  const userIndex = users.findIndex((user) => user.id === id);

  if (userIndex === -1) {
    return res.json({ message: "User ID not found." });
  }

  users.splice(userIndex, 1);
  writeUsers(users);
  res.json({ message: "User deleted successfully." });
});


///////////////Q4////////////////////

app.get("/user", (req, res) => {
  const users = readUsers();
  res.json(users);
});



///////////////Q5////////////////////

app.get("/user/:id", (req, res) => {
  const users = readUsers();
  const id = Number(req.params.id);
  const user = users.find((user) => user.id === id);

  if (!user) {
    return res.json({ message: "User not found." });
  }

  res.json(user);
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));






































