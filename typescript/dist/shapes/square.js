function newSquare(sideLen) {
    return {
        sideLen,
        computeArea: function () {
            return sideLen * sideLen;
        },
        draw: function () {
            console.log("Drawing a Rectangle with sideLen: " + sideLen);
        }
    };
}
export { newSquare };
//# sourceMappingURL=square.js.map