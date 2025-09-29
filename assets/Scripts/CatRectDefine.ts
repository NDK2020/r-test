import { _decorator, CCFloat, Component, Enum, math, Node, Vec2 } from 'cc';
import { UIUtil } from './UIUtil';
const { ccclass, property } = _decorator;

export enum CatCoord
{
    SCREEN, // in pixel
    WORLD,
    LOCAL,
}

@ccclass('CatRectDefine')
export class CatRectDefine  
{

    @property( { type: Enum(CatCoord), group: { name: "Base", style: "section"} })
    public coordType: CatCoord;

    @property( { group: "Base", readonly: true, })
    public size: math.Size =  new math.Size();

    @property( { group: "Corners", readonly: true })
    public topLeftPos: Vec2 = new Vec2();

    @property( { group: "Corners", readonly: true })
    public topRightPos: Vec2 = new Vec2();

    @property( { group: "Corners", readonly: true })
    public bottomLeftPos: Vec2 = new Vec2();

    @property( { group: "Corners", readonly: true })
    public bottomRightPos: Vec2 = new Vec2();

    @property( { type: CCFloat, group: "MinMax", readonly: true })
    public xMin: number;

    @property( { type: CCFloat, group: "MinMax", readonly: true })
    public xMax: number;

    @property( { type: CCFloat, group: "MinMax", readonly: true })
    public yMin: number;

    @property( { type: CCFloat, group: "MinMax", readonly: true })
    public yMax: number;

    public constructor() 
    {
    }

    public calcProps(
        topLeftNode: Node, topRightNode: Node,
        bottomLeftNode: Node, bottomRightNode: Node
    ): void
    {

        switch (this.coordType)
        {
            case CatCoord.SCREEN:
            {
                this.bottomLeftPos  = this.getScreenCoord(bottomLeftNode);
                this.bottomRightPos = this.getScreenCoord(bottomRightNode);
                this.topLeftPos     = this.getScreenCoord(topLeftNode);
                this.topRightPos    = this.getScreenCoord(topRightNode);
                break;
            }

            case CatCoord.WORLD:
            {

                this.bottomLeftPos  = bottomLeftNode.getWorldPosition().toVec2();
                this.bottomRightPos = bottomRightNode.getWorldPosition().toVec2();
                this.topLeftPos     = topLeftNode.getWorldPosition().toVec2();
                this.topRightPos    = topRightNode.getWorldPosition().toVec2();
                break;
            }

            case CatCoord.LOCAL:
            {
                this.bottomLeftPos  = bottomLeftNode.getPosition().toVec2();
                this.bottomRightPos = bottomRightNode.getPosition().toVec2();
                this.topLeftPos     = topLeftNode.getPosition().toVec2();
                this.topRightPos    = topRightNode.getPosition().toVec2();
                break;
            }
        }

        this.calcSize();
        this.calcMinMaxProps();

    }

    public debug(): void
    {
        console.log("%o", {
            coordType: this.coordType,
            size:      this.size,

            topLeftPos:     this.topLeftPos,
            topRightPos:    this.topRightPos,
            bottomLeftPos:  this.bottomLeftPos,
            bottomRightPos: this.bottomRightPos,

            xMin: this.xMin,
            xMax: this.xMax,
            yMin: this.yMin,
            yMax: this.yMax,
        })
    }

    private calcSize(): void
    {
        this.size = new math.Size(
            this.bottomRightPos.x - this.bottomLeftPos.x,
            this.topRightPos.y - this.bottomRightPos.y
        );
    }

    private calcMinMaxProps(): void
    {
        this.xMin = this.bottomLeftPos.x;
        this.xMax = this.bottomRightPos.x;

        this.yMin = this.bottomLeftPos.y;
        this.yMax = this.topLeftPos.y;
    }

    private getScreenCoord(node: Node): Vec2
    {
        return UIUtil.getCamera()
            .worldToScreen(node.getWorldPosition())
            .toVec2()
        ; 
    }


}
