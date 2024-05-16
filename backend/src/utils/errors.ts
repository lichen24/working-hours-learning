export class RequestError extends Error {
  name: string;
  status: number;

  constructor(name: string, message: string, status: number) {
    super(message);
    this.name = name;
    this.status = status;
  }
}

export class ValidationError extends RequestError {
  constructor(message: string) {
    super("ValidationError", message, 400);
  }
}

export class NotAuthenticatedError extends RequestError {
  /** Error with the message "You are not authenticated" */
  constructor() {
    super("NotAuthenticatedError", "You are not authenticated", 401);
  }
}

export class NotAuthorizedError extends RequestError {
  /** Error with the message "You are not authorized" */
  constructor(message?: string) {
    super("NotAuthorizedError", message ?? "You are not authorized", 403);
  }
}

export class InvalidTokenError extends RequestError {
  /** Error with the message "Token is not valid" */
  constructor() {
    super("NotAuthorizedError", "Token is not valid", 403);
  }
}

export class NotAuthorizedAsAdminError extends RequestError {
  /** Error with the message "You are not authorized as an admin" */
  constructor() {
    super(
      "NotAuthorizedAsAdminError",
      "You are not authorized as an admin",
      403
    );
  }
}

export class NotAuthorizedToEditError extends RequestError {
  /** Error with the message "Only admins can edit other users' data" */
  constructor() {
    super(
      "NotAuthorizedToEditError",
      "Only admins can edit other users' data",
      403
    );
  }
}

export class NotFoundError extends RequestError {
  /** Error with the message "{resourceName} not found" */
  constructor(resourceName: string) {
    super("NotFoundError", `${resourceName} not found`, 404);
  }
}

export class BadRequestError extends RequestError {
  /** Error with the message "Unknown endpoint" */
  constructor(message?: string) {
    super("BadRequestError", message ?? "Bad Request", 400);
  }
}

export class UnkownEndpointError extends RequestError {
  /** Error with the message "Unknown endpoint" */
  constructor(message?: string) {
    super("UnkownEndpointError", message ?? "Unknown endpoint", 404);
  }
}

export class UnprocessableContentError extends RequestError {
  constructor(message: string) {
    super("UnprocessableContentError", message, 422);
  }
}
