const people = [
  { name: "John", role: "admin" },
  { name: "Jane", role: "user" },
  { name: "Mike", role: "admin" }
];

const grouped = people.reduce((groups, person) => {
  if (!groups[person.role]) {
    groups[person.role] = [];
  }
  groups[person.role].push(person);
  return groups;
}, {});

console.log(grouped);
