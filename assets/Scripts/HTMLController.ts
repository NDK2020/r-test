import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('HTMLController')
export class HTMLController extends Component 
{
    //#region cocos-lifecyle
    protected onLoad(): void 
    {

    }

    protected start(): void
    {
        this.styleHTML();
    }

    //#endregion cocos-lifecyle

    //#region internal-methods

    protected styleHTML(): void
    {
        const overlay = this.getOverlay();
        // overlay.style.position = 'absolute';

        const canvas = document.getElementById("GameCanvas");
        // canvas.style.position = 'absolute';

        this.getVideo().style.display = 'none';
    }

    protected getOverlay(): HTMLElement
    {
		return document.getElementById('game-overlay');
    }

    protected getVideo(): HTMLVideoElement
    {
		return document.querySelector('#game-overlay video');
    }

    //#endregion internal-methods
}
