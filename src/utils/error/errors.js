const errorTypes = {
    NOT_FOUND : "Not found",
    SERVER_Err : "Server error",
    BAD_REQUEST:"bad request",
    AUTH_ERROR:"AUTH ERROR",
    IMAGE_UPLOAD_ERROR: "Image upload error"
}

export const statusCodes = {
    NOT_FOUND : 404,
    SERVER_Err : 500,
    BAD_REQUEST:400,
    AUTH_ERROR:401,
    IMAGE_UPLOAD_ERROR: 400,
}

Object.freeze(errorTypes)
Object.freeze(statusCodes)

export default errorTypes