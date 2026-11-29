import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
	cloud_name: import.meta.env.CLOUDINARY_CLOUD_NAME || process.env.CLOUDINARY_CLOUD_NAME,
	api_key: import.meta.env.CLOUDINARY_API_KEY || process.env.CLOUDINARY_API_KEY,
	api_secret: import.meta.env.CLOUDINARY_API_SECRET || process.env.CLOUDINARY_API_SECRET,
});

export async function uploadGambarKeCloud(file, folder = "samudera-jaya") {
	const arrayBuffer = await file.arrayBuffer();
	const buffer = Buffer.from(arrayBuffer);

	return new Promise((resolve, reject) => {
		const stream = cloudinary.uploader.upload_stream(
			{
				folder,
				resource_type: "image",
				transformation: [{ quality: "auto", fetch_format: "auto" }],
			},
			(error, result) => {
				if (error) reject(error);
				else resolve(result.secure_url);
			},
		);
		stream.end(buffer);
	});
}

export async function hapusGambarDariCloud(imageUrl) {
	if (!imageUrl || !imageUrl.includes("res.cloudinary.com")) return;

	try {
		const parts = imageUrl.split("/upload/");
		if (parts.length < 2) return;

		const pathWithoutVersion = parts[1].replace(/^v\d+\//, "");
		const publicId = pathWithoutVersion.replace(/\.[^/.]+$/, "");

		await cloudinary.uploader.destroy(publicId);
	} catch (err) {
		console.error("Gagal menghapus gambar dari Cloudinary:", err);
	}
}
