
export class CSSTransformMatrix  {
 private element: HTMLElement;
    private matrix: TransformMatrix;

    constructor(element: HTMLElement) {
        this.element = element;
        this.matrix = this.getCurrentMatrix();
    }

    // Get current transform matrix from element
    public getCurrentMatrix(): TransformMatrix {
        const computedStyle = window.getComputedStyle(this.element);
        const transform = computedStyle.transform;
        
        if (transform === 'none') {
            return { a: 1, b: 0, c: 0, d: 1, tx: 0, ty: 0 };
        }

        const matrix = transform.match(/matrix\(([^)]+)\)/);
        if (matrix && matrix[1]) {
            const values = matrix[1].split(',').map(parseFloat);
            return {
                a: values[0],
                b: values[1],
                c: values[2],
                d: values[3],
                tx: values[4],
                ty: values[5]
            };
        }

        return { a: 1, b: 0, c: 0, d: 1, tx: 0, ty: 0 };
    }

    // Apply stored matrix to element
    public applyMatrix(matrix?: TransformMatrix): void {
        const m = matrix || this.matrix;
        this.element.style.transform = `matrix(${m.a}, ${m.b}, ${m.c}, ${m.d}, ${m.tx}, ${m.ty})`;
        this.matrix = m;
    }

    // Store current matrix
    public storeCurrentMatrix(): void {
        this.matrix = this.getCurrentMatrix();
    }

    // Get stored matrix
    public getStoredMatrix(): TransformMatrix {
        return { ...this.matrix };
    }
}

export type TransformMatrix = 
{
    a: number,
    b: number, 
    c: number,
    d: number,
    tx: number,
    ty: number
}
