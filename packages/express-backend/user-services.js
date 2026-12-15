import mongoose from "mongoose";
import User from "./user.js";

mongoose
  .connect("mongodb://127.0.0.1:27017/users_db")
  .then(() => console.log("Connected to MongoDB"))
  .catch((error) => console.log(error));

function getUsers(name, job) {
  const filter = {};

  if (name !== undefined) {
    filter.name = name;
  }

  if (job !== undefined) {
    filter.job = job;
  }

  return User.find(filter);
}

function findUserById(id) {
  return User.findById(id);
}

function addUser(user) {
  const newUser = new User(user);
  return newUser.save();
}

function deleteUserById(id) {
  return User.findByIdAndDelete(id);
}

export default {
  getUsers,
  findUserById,
  addUser,
  deleteUserById,
};
