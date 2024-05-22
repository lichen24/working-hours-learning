const magicNumbers: { [numbers: string]: string } = {
  "89504e47": "png",
  ffd8ffe0: "jpg",
  ffd8ffe2: "jpg",
  ffd8ffe3: "jpg",
  "47494638": "gif",
};

export const fileTypeFromBuffer = (buffer: Buffer): string | undefined => {
  const bufferStr = buffer.toString("hex");

  const result = Object.keys(magicNumbers).find((magicNumber) => {
    return bufferStr.startsWith(magicNumber);
  });

  if (!result) return undefined;

  return magicNumbers[result];
};
