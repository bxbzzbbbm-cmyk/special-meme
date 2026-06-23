const express = require("express");
const crypto = require("crypto");

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 5900;

let connectedDevice = null;

function generatePin() {
  return crypto.randomInt(1000, 10000).toString();
}

app.get("/get-devices", (req, res) => {
  const device = {
    id: crypto.randomBytes(4).toString("hex"),
    name: `Android-${crypto.randomInt(1000, 9999)}`
  };

  res.json({
    success: true,
    device
  });
});

app.post("/connect-devices", (req, res) => {
  const { deviceId, deviceName } = req.body;

  if (!deviceId || !deviceName) {
    return res.status(400).json({
      success: false,
      error: "deviceId and deviceName required"
    });
  }

  connectedDevice = {
    id: deviceId,
    name: deviceName,
    connectedAt: new Date().toISOString()
  };

  res.json({
    success: true,
    message: "Device connected",
    device: connectedDevice
  });
});

app.get("/generate-pin", (req, res) => {
  if (!connectedDevice) {
    return res.status(400).json({
      success: false,
      error: "Please connect devices first"
    });
  }

  const pin = generatePin();

  res.json({
    success: true,
    pin,
    device: connectedDevice.name
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://127.0.0.1:${PORT}`);
});
