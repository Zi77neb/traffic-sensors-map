const xlsx = require("xlsx");
const { MongoClient } = require("mongodb");

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log("✅ Connecté à MongoDB");

    const db = client.db("traffic");
    const collection = db.collection("sensors");

    // Lire Excel
    const workbook = xlsx.readFile("./data/data.csv");
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = xlsx.utils.sheet_to_json(sheet);

    console.log("📄 Nombre de lignes :", data.length);

    // Transformer données
    const sensors = data
  .map(row => {
    const lat = parseFloat(row.Latitude);
    const lng = parseFloat(row.Longitude);

    // Vérifier coordonnées valides
    if (
      isNaN(lat) || isNaN(lng) ||
      lat < -90 || lat > 90 ||
      lng < -180 || lng > 180
    ) {
      return null;
    }

    return {
      sensor_id: row["Sensor ID"],
      freeway: row.Freeway,
      direction: row.Direction,
      location: {
        type: "Point",
        coordinates: [lng, lat]
      }
    };
  })
  .filter(item => item !== null);
    // Nettoyer + insérer
    await collection.deleteMany({});
    await collection.insertMany(sensors);

    // Index géospatial
    await collection.createIndex({ location: "2dsphere" });

    console.log("🎉 Import terminé !");
  } catch (err) {
    console.error("❌ Erreur :", err);
  } finally {
    await client.close();
  }
}

run();