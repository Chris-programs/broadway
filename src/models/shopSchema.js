import mongoose from 'mongoose';

const shopSchema = new mongoose.Schema(
  {
    Id: {
      type: String,
      required: true,
    },
    District_en: {
      type: String,
      required: true,
    },
    District_cn: {
      type: String,
      required: true,
    },
    Name_en: {
      type: String,
      required: true,
    },
    Name_cn: {
      type: String,
      required: true,
    },
    Address_en: {
      type: String,
      required: true,
    },
    Address_cn: {
      type: String,
      required: true,
    },
    Opening_hours_en: {
      type: String,
      required: true,
    },
    Opening_hours_cn: {
      type: String,
      required: true,
    },
    Phone: {
      type: String,
      required: true,
    },
    Longitude: {
      type: Number,
      required: true,
    },
    Latitude: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export const Shop = mongoose.model('Shop', shopSchema);
