import { newRenderer } from "./renderer.js"
import { newRectangle } from "./shapes/rectangle.js";
import { newCircle } from "./shapes/circle.js";
import { newSquare } from "./shapes/square.js";

const Shape: Shape = newSquare(2)
const renderer = newRenderer(Shape)
renderer.draw();