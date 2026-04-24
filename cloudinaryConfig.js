const cloudinary = require('cloudinary').v2;

cloudinary.config({
   cloud_name: "doyn9x8da",
   api_key: "492296194738354",
   api_secret: "JWGEGr0SO2K5pfpLGmIT6ZPkcK8",
   secure: true,
   cdn_subdomain: true,
});
const uploadImg = async (fileBuffer, publicId) => {
    return new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
            {
                public_id: publicId,
                resource_type: "auto" },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result.secure_url);
                }
            }
        ).end(fileBuffer);
    });
};


module.exports = {
    uploadImg
};