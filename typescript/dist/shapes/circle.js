function newCircle(radius) {
    return {
        radius,
        computeArea: function () {
            return Math.PI * radius * radius;
        },
        draw: function () {
            console.log("Drawing a Circle with radius: " + radius);
        }
    };
}
export { newCircle };
//# sourceMappingURL=circle.js.map