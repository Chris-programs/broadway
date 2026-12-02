import express from 'express';
import { Shop } from '../models/shopSchema.js';

const router = express.Router();

// Helper function to calculate distance in km
function haversineDistance(coords1, coords2) {
  const toRad = (x) => (x * Math.PI) / 180;
  const R = 6371; // Earth radius in km

  const dLat = toRad(coords2.latitude - coords1.latitude);
  const dLon = toRad(coords2.longitude - coords1.longitude);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(coords1.latitude)) *
      Math.cos(toRad(coords2.latitude)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// 1. Get all shops - GET http://localhost:8080/shop/
router.get('/', async (req, res) => {
  try {
    const dataList = await Shop.find();

    if (dataList.length === 0) {
      return res.status(404).json({ message: 'No shop is found' });
    }

    res.status(200).json(dataList);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 2. Get shops within 2km radius - GET http://localhost:8080/shop/:Latitude/:Longitude
router.get('/:Latitude/:Longitude', async (req, res) => {
  try {
    const lat = parseFloat(req.params.Latitude);
    const lon = parseFloat(req.params.Longitude);

    if (isNaN(lat) || isNaN(lon)) {
      return res.status(400).json({
        message: 'Latitude and Longitude must be valid numbers.',
      });
    }

    const userCoords = { latitude: lat, longitude: lon };
    const allShops = await Shop.find();

    const nearbyShops = allShops.filter((shop) => {
      const shopCoords = { latitude: shop.Latitude, longitude: shop.Longitude };
      return haversineDistance(userCoords, shopCoords) <= 2;
    });

    if (nearbyShops.length === 0) {
      return res.status(404).json({
        message: 'No nearby shops found within 2km.',
      });
    }

    res.status(200).json(nearbyShops);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 3. Add a new shop - POST http://localhost:8080/shop/
router.post('/', async (req, res) => {
  try {
    const {
      Id,
      District_en,
      District_cn,
      Name_en,
      Name_cn,
      Address_en,
      Address_cn,
      Opening_hours_en,
      Opening_hours_cn,
      Phone,
      Longitude,
      Latitude,
    } = req.body;

    if (!Id || !Name_en || !Name_cn || !Address_en || !Address_cn) {
      return res.status(400).json({
        message: 'Required shop fields are missing.',
      });
    }

    const existingShop = await Shop.findOne({ Id });
    if (existingShop) {
      return res.status(400).json({
        message: `Shop with Id ${Id} already exists.`,
      });
    }

    const newShop = new Shop({
      Id,
      District_en,
      District_cn,
      Name_en,
      Name_cn,
      Address_en,
      Address_cn,
      Opening_hours_en,
      Opening_hours_cn,
      Phone,
      Longitude,
      Latitude,
    });

    await newShop.save();

    res.status(201).json(newShop);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 4. Update shop by Id (e.g. HK001) - PUT http://localhost:8080/shop/:id
router.put('/:id', async (req, res) => {
  try {
    const updatedShop = await Shop.findOneAndUpdate(
      { Id: req.params.id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedShop) {
      return res.status(404).json({ message: 'Shop not found' });
    }

    res.status(200).json(updatedShop);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 5. Delete shop by Id (e.g. HK001) - DELETE http://localhost:8080/shop/:id
router.delete('/:id', async (req, res) => {
  try {
    const deletedShop = await Shop.findOneAndDelete({ Id: req.params.id });

    if (!deletedShop) {
      return res.status(404).json({ message: 'Shop not found' });
    }

    res.status(200).json(deletedShop);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
