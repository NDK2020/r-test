import { _decorator, Component, Node, Vec2 } from 'cc';
import { CatRectDefine } from './CatRectDefine';
const { ccclass, property } = _decorator;

@ccclass('CatRect')
export class CatRect extends Component 
{

    @property( { type: Node, group: { name: "Ref", style: "section"} })
    protected topLeftNode: Node;

    @property( { type: Node, group: "Ref"})
    protected topRightNode: Node;

    @property( { type: Node, group: "Ref" })
    protected bottomLeftNode: Node;

    @property( { type: Node, group: "Ref"})
    protected bottomRightNode: Node;

    //--------------------

    @property( { type: CatRectDefine, group: "Define", readonly: true, })
    public screen: CatRectDefine = new CatRectDefine();

    @property( { type: CatRectDefine, group: "Define", readonly: true, })
    public world: CatRectDefine = new CatRectDefine();

    @property( { type: CatRectDefine, group: "Define", readonly: true, })
    public local: CatRectDefine = new CatRectDefine();

    protected allCatRectDefines: CatRectDefine[] = [];


    //#region cocos-lifecycle

    protected onLoad(): void
    {
        this.allCatRectDefines =  [
            this.screen, this.world, this.local
        ];
    }

    //#region cocos-lifecycle

    //#region public-methods
    public calc(): void
    {
        this.allCatRectDefines.forEach(catRectDefine => catRectDefine.calcProps(
            this.topLeftNode, this.topRightNode, this.bottomLeftNode, this.bottomRightNode
        ))
    }

    public getRelativeRatio(refPos: Vec2): { fromLeft: number, fromBottom: number }
    {
       const dxRef = refPos.x - this.world.xMin;
       const dyRef = refPos.y - this.world.yMin;
        return {
            fromLeft: dxRef / this.world.size.width,  
            fromBottom: dyRef / this.world.size.height,  
        }
    }

    //#endregion public-methods

    //#region internal-methods

    //#endregion internal-methods
}
