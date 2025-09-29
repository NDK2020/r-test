import { _decorator, Button, Color, Component, Node, Sprite } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('ButtonOnHover')
export class ButtonOnHover extends Component 
{

    protected button: Button;

    @property({ group: "Colors" })
    protected defaultColor = Color.WHITE;

    @property({  group: "Colors" })
    protected hoverColor = new Color().fromHEX('#D1C7C7');

    //#region cocos-lifecycle
    protected onLoad() 
    {
        this.button = this.node.getComponent(Button);
        this.registerHoverEvent(true);
    }

    //#endregion cocos-lifecycle


    protected registerHoverEvent(enable: boolean): void
    {
        if (enable)
        {
            this.button.node.on(Node.EventType.MOUSE_ENTER, this.onMouseEnter, this);
            this.button.node.on(Node.EventType.MOUSE_LEAVE, this.onMouseLeave, this);
        }
        else 
        {
            this.button.node.off(Node.EventType.MOUSE_ENTER, this.onMouseEnter, this);
            this.button.node.off(Node.EventType.MOUSE_LEAVE, this.onMouseLeave, this);
        }
    }

    protected onMouseEnter(): void
    {
        this.button.getComponent(Sprite).color = this.hoverColor; 
    }

    protected onMouseLeave(): void
    {
        this.button.getComponent(Sprite).color = this.defaultColor; 
    }

}
