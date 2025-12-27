const fs = require("fs");
const fsp = require("fs").promises;
const path = require("path");
const bcrypt = require("bcrypt");
const UserSchema = require("../validations/UserValidate");

let users = [];

const userFilepath = path.join(__dirname, "..", "db", "user.json");

// load file
if (fs.existsSync(userFilepath)) {
  const userFile = fs.readFileSync(userFilepath, "utf8");
  users = JSON.parse(userFile);
} else {
  fs.writeFileSync(userFilepath, "[]");
}


// ================= FIND ALL =================
function FindAll(req, res) {
  res.json({ data: users });
}


// ================= FIND ONE =================
function FindOne(request, response, next) {
  const id = Number(request.params.id);
  const index = users.findIndex(user => user.id === id);

  if (index === -1) {
    response.status(404);
    return next(new Error("User not found"));
  }

  response.json({ data: users[index] });
}



// ================= CREATE =================
async function Create(request, response, next) {
  try {
    // Validate
    const { error } = UserSchema.validate(request.body);
    if (error) {
      response.status(400);
      return next(new Error(error.message));
    }

    const { email, password } = request.body;

    // check exist
    const existUser = users.find(user => user.email === email);
    if (existUser) {
      response.status(409);
      return next(new Error("Email already exists"));
    }

    // hash password
    const hashPassword = await bcrypt.hash(password, 12);

    const newUser = {
      id: users.length + 1,
      email,
      password: hashPassword
    };

    users.push(newUser);

    await fsp.writeFile(userFilepath, JSON.stringify(users));

    response.status(201).json({
      message: "User created successfully",
      data: newUser
    });

  } catch (error) {
    response.status(500);
    next(new Error("Internal Server Error"));
  }
}



// ================= UPDATE =================
async function Updateuser(request, response, next) {
  try {
    const id = Number(request.params.id);
    const { email, password } = request.body;

    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
      response.status(404);
      return next(new Error("User not found"));
    }

    // check email unique
    if (email) {
      const emailExist = users.find(
        user => user.email === email && user.id !== id
      );
      if (emailExist) {
        response.status(409);
        return next(new Error("Email already exists"));
      }

      users[index].email = email;
    }

    if (password) {
      users[index].password = await bcrypt.hash(password, 12);
    }

    await fsp.writeFile(userFilepath, JSON.stringify(users));

    response.json({
      message: "User updated successfully",
      data: users[index]
    });

  } catch (err) {
    response.status(500);
    next(new Error("Internal Server Error"));
  }
}



// ================= DELETE =================
async function removeUser(request, response, next) {
  try {
    const id = Number(request.params.id);

    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
      response.status(404);
      return next(new Error("User not found"));
    }

    const deletedUser = users.splice(index, 1);

    await fsp.writeFile(userFilepath, JSON.stringify(users));

    response.json({
      message: "User deleted successfully",
      data: deletedUser
    });

  } catch (err) {
    response.status(500);
    next(new Error("Internal Server Error"));
  }
}



module.exports = {
  FindAll,
  FindOne,
  Create,
  Updateuser,
  removeUser
};
