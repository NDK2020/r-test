import { _decorator, Button, Component, Node, Sprite, SpriteFrame, v3, Vec3, view } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('VideoToolbar')
export class VideoToolbar extends Component 
{
    
    protected onPlayingCB: () => void;
    protected onPausedCB: () => void;
    protected onStoppedCB: () => void;
    protected onFullScreenChangeCB: () => void;

    @property( { type: Node, group: "Toolbar" })
    protected buttonsRoot: Node;

    @property( { type: Button, group: "Toolbar" })
    protected playButton: Button;

    @property( { type: Button, group: "Toolbar" })
    protected stopButton: Button;

    @property( { type: SpriteFrame, group: "Toolbar" })
    protected playSpriteFrame: SpriteFrame;

    @property( { type: SpriteFrame, group: "Toolbar" })
    protected pauseSpriteFrame: SpriteFrame;

    protected buttonsRootInitPos: Vec3;
    protected fullscreenLeftBottomPos: Vec3;
    

    //#region cocos-lifecycle

    protected onLoad(): void
    {
        this.buttonsRootInitPos = this.buttonsRoot.getPosition().clone();
        const d = view.getDesignResolutionSize();
        this.fullscreenLeftBottomPos = v3(-d.x, -d.y, 0)
    }

    //#endregion cocos-lifecycle

    //#region public-methods

    public onPlaying(): void
    {
        this.playButton.getComponent(Sprite).spriteFrame = this.pauseSpriteFrame;
    }

    public onPaused(): void
    {
        this.playButton.getComponent(Sprite).spriteFrame = this.playSpriteFrame;
    }

    public onStopped(): void
    {
        this.playButton.getComponent(Sprite).spriteFrame = this.playSpriteFrame;
    }

    public onFullScreenChange(isOn: boolean): void
    {
        const newPos = isOn ? this.fullscreenLeftBottomPos : this.buttonsRootInitPos; 
        this.buttonsRoot.setPosition(newPos);
    }

    //#endregion public-methods

}
