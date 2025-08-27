const ImageKit = require("imagekit");
const mongoose = require("mongoose");

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

const uploadImage = async (bufferImage) => {
  try {
    const res = await imagekit.upload({
      file: bufferImage,
      fileName: new mongoose.Types.ObjectId().toString(),
      folder: "imageCaptionGenerator",
    });

    return res.url;
  } catch (error) {
    console.error(error);
  }
};


module.exports = { uploadImage };