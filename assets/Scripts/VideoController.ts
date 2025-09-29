import { _decorator, Button, Component, EventKeyboard, EventTouch, input, Input, KeyCode, Node, screen, Size, Slider, Sprite, SpriteFrame, v2, v3, VideoClip, VideoPlayer, view } from 'cc';
import { CSSTransformMatrix } from './CSSTransformMatrix';
import { UIUtil } from './UIUtil';
import { VideoToolbar } from './VideoToolbar';
import { VideoSlider } from './VideoSlider';
const { ccclass, property } = _decorator;

@ccclass('VideoController')
export class VideoController extends Component 
{

    @property( { group: { name: "State", style: "section"}, readonly: true })
    protected isPlaying: boolean = false;

    @property( { type:  VideoPlayer , group: "Video" })
    protected videoPlayer: VideoPlayer;

    @property( { type: VideoClip, group: "Video" })
    protected videoClip: VideoClip;

    @property( { type: VideoSlider, group: "Slider" })
    protected slider: VideoSlider;

    @property( { type: VideoToolbar, group: "Toolbar" })
    protected toolbar: VideoToolbar;

    protected transformMatrix: CSSTransformMatrix;

    //#region cocos-lifecycle
    protected onLoad(): void
    {
        this.videoPlayer.enabled = true;
        this.registerEvents();
    }

    protected start(): void
    {

        this.scheduleOnce(() => {
            this.transformMatrix = new CSSTransformMatrix(this.getCCVideo());
            this.transformMatrix.storeCurrentMatrix();
            this.debugVideoStyle();
        }, 0.2)

    }

    protected update(deltaTime: number): void
    {
    }
    //#endregion cocos-lifecycle


    //#region internal-methods            

    protected registerEvents(): void
    {
        input.on(Input.EventType.TOUCH_END, this.onTouchEnd, this);
        input.on(Input.EventType.KEY_DOWN, this.onKeyDown, this);
        screen.on('fullscreen-change', this.onFullScreenChange, this);

        this.videoPlayer.node.on(VideoPlayer.EventType.PLAYING, this.onPlaying, this);
        this.videoPlayer.node.on(VideoPlayer.EventType.PAUSED, this.onPaused, this);
        this.videoPlayer.node.on(VideoPlayer.EventType.STOPPED, this.onStopped, this);

        this.slider.registerOnUpdateCB(this.onSliderUpdate.bind(this));
    }

    protected onPlaying(): void
    {
        this.toolbar.onPlaying();
    }

    protected onPaused(): void
    {
        this.toolbar.onPaused();
    }

    protected onStopped(): void
    {
        this.toolbar.onStopped();
    }

    protected onSliderUpdate(slider: Slider): void
    {
        slider.progress = this.videoPlayer.currentTime / this.videoPlayer.duration;
    }

    protected onSliderChange(slider: Slider) {
        this.videoPlayer.currentTime = slider.progress * this.videoPlayer.duration;
    }

    protected onFullScreenChange():void
    {
        const windowSize = screen.windowSize;
        const v = view.getVisibleSizeInPixel();
        const d = view.getDesignResolutionSize(); 
        // const newSize = new Size(window.innerWidth, window.innerHeight)
        // screen.windowSize = new Size(
        //     newSize.width * screen.devicePixelRatio,
        //     newSize.height * screen.devicePixelRatio
        // );

        this.debugOnFullScreenChange();

        const video = this.getCCVideo();

        const viewportSize = {
            width: windowSize.width / screen.devicePixelRatio,
            height: windowSize.width / screen.devicePixelRatio
        }

        if (screen.fullScreen())
        {
            video.style.bottom = ` ${ ((windowSize.height - v.height) / 2) }px`
            video.style.position = 'absolute';
            video.style.left = '0';
            video.style.top = '0';
            video.style.width = '100%';
            video.style.height = '100%';
            // video.style.left = `${ viewportSize.width/2 - (viewportSize.width * 0.8)/2 }px`;
            // video.style.width = `${ viewportSize.width * 0.8 }`;
            video.style.objectFit = 'cover';
            video.style.transform = 'none';
            // video.style['-webkit-transform'] = 'none';

            this.slider.onFullScreenChange(true);
            this.toolbar.onFullScreenChange(true);

        }
        else 
        {
            video.style.position        = 'absolute';
            video.style.bottom          = '0px';
            video.style.left            = '0px';
            video.style.transformOrigin = '0px 100% 0px';
            video.style.width           = '1280px';
            video.style.height          = '720px';
            video.style.objectFit       = 'none';
            video.style.top             = 'unset';
            this.transformMatrix.applyMatrix();
            // video.style['-webkit-transform'] = 'none';

            this.slider.onFullScreenChange(false);
            this.toolbar.onFullScreenChange(false);

        }

    }

    private onTouchEnd(eventTouch: EventTouch): void
    {
        const touchCoordInWorld = UIUtil.getCamera()
            .screenToWorld(eventTouch.getLocation().toVec3())
            .toVec2()
        ;
        console.log("[VideoController][onTouchEnd] %o", 
            {
                uiLocation:     eventTouch.getUILocation(),
                locationInView: eventTouch.getLocationInView(),
                target:         eventTouch.currentTarget,
                touchCoordInWorld: touchCoordInWorld
            }
        );
        console.log("#############")

        UIUtil.debugViewAndScreen();
    }

    private onKeyDown(event: EventKeyboard): void
    {
        console.log("[VidCtrl][onKeyDown] ", {
            keyCode: KeyCode[event.keyCode],
        });

        if (event.keyCode === KeyCode.SPACE)
        {
            this.toggleVideoPlay();
        }

        if (event.keyCode === KeyCode.EQUAL)
        {
            this.toggleOnStayBottom();
        }
    }

    protected onClickPlay(): void
    {
        this.toggleVideoPlay();
        console.log("[VidCtrl][onClickPlay]: isPlaying:", this.videoPlayer.isPlaying);
    }

    protected onClickStop(): void
    {
        this.videoPlayer.stop();
        console.log("[VidCtrl] onClickStop");
    }

    protected onClickToggleFullscreen(): void
    {
        if (!screen.fullScreen())
        {
            this.videoPlayer.fullScreenOnAwake = true;
        }
        else
        {
            this.videoPlayer.fullScreenOnAwake = false;
            screen.exitFullScreen();
        }

        console.log("[VidCtrl][onClickToggleFullscreen] fullScreenOnAwake", this.videoPlayer.fullScreenOnAwake);
    }

    protected getCCVideo(): HTMLVideoElement
    {
        const videos = document.querySelectorAll('.cocosVideo');
		return videos[0] as HTMLVideoElement;
    }

    protected toggleVideoPlay(): void
    {
        if (this.videoPlayer.isPlaying)
        {
            this.videoPlayer.pause();
        }
        else
        {
            this.videoPlayer.play();
        }
    }

    protected toggleOnStayBottom(): void
    {  
        this.videoPlayer.stayOnBottom = !this.videoPlayer.stayOnBottom;
        console.log("[VidCtrl] onStayBottom=", this.videoPlayer.stayOnBottom);
    }
    //#endregion internal-methods

    //#region debug

    protected debugVideoStyle(): void
    {
        const style = this.getCCVideo().style;
        console.log("[VidCtrl] ccVidStyle=", {
            visibility:      style.visibility,
            position:        style.position,
            bottom:          style.bottom,
            left:            style.left,
            transformOrigin: style.transformOrigin,
            zIndex:          style.zIndex,
            width:           style.width,
            height:          style.height,
            objectFit:       style.objectFit,
            transform:       style.transform
        });
    }

    protected debugOnFullScreenChange(): void
    {

        console.log("[VidCtrl][onFullScreenChange]", {
            fullScreenOnAwake: this.videoPlayer.fullScreenOnAwake,
            view: {
                visibleSize:          view.getVisibleSize(),
                visibleSizeInPixel:   view.getVisibleSizeInPixel(),
                visibleOriginInPixed: view.getVisibleOriginInPixel(),
                visibleOrigin:        view.getVisibleOrigin(),
                viewportRect:         view.getViewportRect(),
                resolutionPolicy:     view.getResolutionPolicy(),
                frameSize:            view.getFrameSize(),
                designResolutionSize: view.getDesignResolutionSize(),
                canvasSize:           view.getCanvasSize(),
                ratio:                view.getDevicePixelRatio(),
            },
            screen: {
                windowSize: screen.windowSize,
                resolution: screen.resolution,
                devicePixelRatio: screen.devicePixelRatio
            }
        })
    }

    //#endregion debug
}

