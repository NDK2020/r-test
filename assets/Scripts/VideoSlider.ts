import { _decorator, Component, Node, view, Slider, v3, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('VideoSlider')
export class VideoSlider extends Component 
{

    @property( { type: Slider, group: "Slider" })
    protected slider: Slider;

    protected onUpdateCB: (slider: Slider) => void;

    protected initPos: Vec3;
    protected fullscreenLeftBottomPos: Vec3;

    //#region cocos-lifecycle
    protected onLoad(): void
    {
        this.initPos = this.slider.node.getPosition().clone();
        const d = view.getDesignResolutionSize();
        this.fullscreenLeftBottomPos = v3(-d.x, -d.y, 0)
    }

    protected update(deltaTime: number) 
    {
        this.onUpdateCB?.(this.slider);
    }
    //#endregion cocos-lifecycle

    //#region public-methods

    public onFullScreenChange(isOn: boolean): void
    {
        const offset = {
            x: isOn ? 200 : 0,
            y: isOn ? 100 : 0
        }
        let newPos = isOn ? this.fullscreenLeftBottomPos : this.initPos;
        newPos     = v3(newPos.x + offset.x, newPos.y + offset.y, 0);

        this.slider.node.setPosition(newPos);
    }

    public getSlider(): Slider
    {
        return this.slider;
    }

    public registerOnUpdateCB(cb: (slider: Slider) => void): void
    {
        this.onUpdateCB = cb;
    }

    //#endregion public-methods
}
