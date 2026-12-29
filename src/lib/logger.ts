import pino from "pino";

export const logger = pino({
  name: "p2p-rental",
  redact: ["password", "*.password", "*.nidNumber", "*.nidPhotoKey", "phoneNumber"]
});
