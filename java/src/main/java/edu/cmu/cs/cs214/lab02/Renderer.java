package edu.cmu.cs.cs214.lab02;

import edu.cmu.cs.cs214.lab02.shapes.*;

public class Renderer {
    private Shape Shape;
    
    Renderer(Shape Shape) {
        this.Shape = Shape;
    }


    public void draw() {
        double area = Shape.getArea();
    //     assume implementation
        System.out.println("Shape printed\n" + "Its area is " + area);
    }
}
