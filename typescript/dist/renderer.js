function newRenderer(Shape) {
    return {
        draw() {
            const area = Shape.computeArea();
            console.log("Shape drawn\n" + "Its area is " + area);
        }
    };
}
export { newRenderer };
//# sourceMappingURL=renderer.js.map