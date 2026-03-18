const Item = require("../models/Item");

exports.getItems = async (req, res) => {
  const items = await Item.find();
  console.log(`line 5: ${items}`);
  res.json(items);
};

exports.createItem = async (req, res) => {
  const item = await Item.create({
    name: req.body.name
  });
  console.log(`line 13: ${item}`);
  res.json(item);
};

exports.updateItem = async (req, res) => {
  const item = await Item.findByIdAndUpdate(
    req.params.id,
    { name: req.body.name },
    { new: true }
  );
  console.log(`line 23: ${item}`);
  res.json(item);
};

exports.deleteItem = async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  console.log(`line 13: ${req.params.id}`);
  res.json({ message: "Deleted" });
};