const users = [];

function createUser(username, email) {
  const user = {
    username,
    email,
    followers: [],
    following: [],
  };

  users.push(user);
  console.log("User created:", user);
}

function followUser(user, target) {
  const u = users.find((x) => x.username === user);
  const t = users.find((x) => x.username === target);

  if (!u || !t) {
    console.log("User not found");
    return;
  }

  u.following.push(target);
  t.followers.push(user);

  console.log(user + " follows " + target);
}

// TEST
createUser("john", "john@email.com");
createUser("anna", "anna@email.com");

followUser("john", "anna");

console.log(users);
