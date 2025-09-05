import { newRenderer } from "./renderer.js";
import { newSquare } from "./shapes/square.js";
const Shape = newSquare(2);
const renderer = newRenderer(Shape);
renderer.draw();
//# sourceMappingURL=index.js.map