
let wishlist = [];

exports.getWishlist = (req, res) => {
  res.json(wishlist);
};

exports.addToWishlist = (req, res) => {
  const toy = req.body;
  wishlist.push(toy);
  res.status(201).json({ message: "Added to wishlist", toy });
};

exports.removeFromWishlist = (req, res) => {
  const id = req.params.id;
  wishlist = wishlist.filter(toy => toy.id !== id);
  res.json({ message: "Removed from wishlist" });
};
