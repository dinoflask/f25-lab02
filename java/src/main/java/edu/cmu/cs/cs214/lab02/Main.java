package edu.cmu.cs.cs214.lab02;

import edu.cmu.cs.cs214.lab02.shapes.*;


public class Main {
    public static void main(String[] args) {
        Shape Shape = new Circle(3);

        Renderer renderer = new Renderer(Shape);

        renderer.draw();
    }
}
