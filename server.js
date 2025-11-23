// Import Express, and other packages
const express = require("express");

//Create an Express app
const app = express();

//Define a route here

app.get("/greetings/:name/", (req, res) => {
  const name = req.params.name;
  res.send(
    `Hello there ${name}!  What a delight it is to see you once more, ${name}.`
  );
});

app.get("/roll/:num/", (req, res) => {
  const num = Number(req.params.num);
  if (Number.isNaN(num)) {
    return res.send("You must roll a umber!");
  }
  res.send(`You rolled a ${num}`);
});

/*4. Filter Shoes by Query Parameters
Use the following array of shoes in this challenge:*/

const shoes = [
  { name: "Birkenstocks", price: 50, type: "sandal" },
  { name: "Air Jordans", price: 500, type: "sneaker" },
  { name: "Air Mahomeses", price: 501, type: "sneaker" },
  { name: "Utility Boots", price: 20, type: "boot" },
  { name: "Velcro Sandals", price: 15, type: "sandal" },
  { name: "Jet Boots", price: 1000, type: "boot" },
  { name: "Fifty-Inch Heels", price: 175, type: "heel" },
];

app.get("/shoes", (req, res) => {
  let { "min-price": minPrice, "max-price": maxPrice, type } = req.query;

  let filtered = shoes;

  if (minPrice) {
    filtered = filtered.filter((shoe) => shoe.price >= Number(minPrice));
  }

  if (maxPrice) {
    filtered = filtered.filter((shoe) => shoe.price <= Number(maxPrice));
  }

  if (type) {
    filtered = filtered.filter((shoe) => shoe.type === type);
  }

  res.json(filtered);
});

// Listen for requests on port 3000
app.listen(3000, () => {
  console.log("Listening on port 3000");
});
