const StoreSearch = require("../models/StoreSearch");

const getNearbyStores = async (req, res) => {
  try {
    const { location, pincode } = req.body;

    if (!location && !pincode) {
      return res
        .status(400)
        .json({ message: "Location or pincode is required" });
    }

    // Generate mock agro stores
    const mockStores = [
      {
        name: "Green Valley Agro Store",
        address: "123 Farm Road, Market Street",
        distance: parseFloat((Math.random() * 9 + 1).toFixed(1)),
        contact: "+91 98765 43210",
      },
      {
        name: "Krishi Seva Kendra",
        address: "456 Agriculture Lane, Central Plaza",
        distance: parseFloat((Math.random() * 9 + 1).toFixed(1)),
        contact: "+91 98765 43211",
      },
      {
        name: "FarmTech Solutions",
        address: "789 Crop Avenue, Industrial Area",
        distance: parseFloat((Math.random() * 9 + 1).toFixed(1)),
        contact: "+91 98765 43212",
      },
      {
        name: "Annapurna Seeds & Fertilizers",
        address: "321 Harvest Street, Town Center",
        distance: parseFloat((Math.random() * 9 + 1).toFixed(1)),
        contact: "+91 98765 43213",
      },
      {
        name: "Bharat Agro Supplies",
        address: "654 Mandi Road, Village Square",
        distance: parseFloat((Math.random() * 9 + 1).toFixed(1)),
        contact: "+91 98765 43214",
      },
    ];

    // Sort stores by distance (ascending)
    mockStores.sort((a, b) => a.distance - b.distance);

    await StoreSearch.create({
      userId: req.user?.id || null,
      input: location || pincode,
      stores: mockStores,
    });

    res.status(200).json({
      input: location || pincode,
      stores: mockStores,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getNearbyStores };
