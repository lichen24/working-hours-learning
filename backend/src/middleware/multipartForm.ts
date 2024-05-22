import { StatusCodes } from "http-status-codes";
import multer from "multer";
import { RequestError } from "../utils/errors";

export const multipartFormMiddleware = multer({
  fileFilter(req, file, callback) {
    if (!file.originalname.match(/\.(jpg|jpeg|png|gif|webp|svg)$/)) {
      return callback(
        new RequestError(
          StatusCodes.BAD_REQUEST,
          "Only image files are allowed!"
        )
      );
    }
    callback(null, true);
  },
  limits: {
    // Set max file size to 5 MB
    fileSize: 5 * 1024 * 1024,
  },
});

// On the usage of this middleware, refer to the following documentation:
// https://github.com/expressjs/multer#Usage
