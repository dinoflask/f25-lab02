function newRectangle(width, height) {
    return {
        width,
        height,
        computeArea: function () {
            return width * height;
        },
        draw: function () {
            console.log("Drawing a Rectangle with width: " + width + " and height: " + height);
        }
    };
}
export { newRectangle };
//# sourceMappingURL=rectangle.js.map