import { Node, director, Canvas, UITransform, v3, Camera, Vec3, EventTouch, math, view, screen } from "cc"


export class UIUtil 
{

    private static canvas: Canvas;
    private static sizeZero: math.Size = new math.Size(0, 0);

    public static getCanvas(): Canvas
    {
        if (this.canvas == null)
        {
            UIUtil.canvas = director.getScene().getComponentInChildren(Canvas);
        }

        return UIUtil.canvas;
    }

    private static camera: Camera;

    public static getCamera(): Camera
    {
        if (this.camera == null)
        {
            UIUtil.camera = director.getScene().getComponentInChildren(Camera);
        }

        return UIUtil.camera;
    }

    public static getCenter(): Vec3
    {
        return UIUtil.getCanvas().node.worldPosition;
    }

    public static getLeft(): number
    {
        return -UIUtil.getCanvas().node.worldPosition.x;
        // return 0;
    }

    public static getRight(): number
    {
        return UIUtil.getCanvas().node.worldPosition.x * 2;
    }

    public static getTopY(): number
    {
        return UIUtil.getCanvas().node.worldPosition.y;
    }

    public static getBottomY(): number
    {
        // return -ScreenUtil.getCanvas().node.worldPosition;
        return 0;
    }

    public static isTouchInsideUINode(node: Node, eventTouch: EventTouch): boolean
    {
        const uiTransform = node.getComponent(UITransform);
        const w           = uiTransform.width;
        const h           = uiTransform.height;
        const curPos      = node.getWorldPosition();

        const touchCoordInWorld = UIUtil.getCamera()
            .screenToWorld(eventTouch.getLocation().toVec3())
            .toVec2()
        ;

        const left   = curPos.x - w/2;
        const right  = curPos.x + w/2;
        const top    = curPos.y + h/2;
        const bottom = curPos.y - h/2;

        if (touchCoordInWorld.x < left)   return false 
        if (touchCoordInWorld.x > right)  return false 
        if (touchCoordInWorld.y > top)    return false 
        if (touchCoordInWorld.y < bottom) return false 

        return true;
    }

    public static getUINodeScaleInsideScreen(node: Node, ratio: number = 1): Vec3
    {
        const uiTransform   = node.getComponent(UITransform);
        const curWidth      = uiTransform.width;

        const designWidth  = view.getDesignResolutionSize().width;

        // ScreenUtil.debugViewAndScreen();

        if (curWidth < designWidth)
        {
            return node.scale.clone();
        }

        const curScaleX = node.scale.clone().x;
        const newScaleX = designWidth * curScaleX / curWidth;


        return math.Vec3.ONE.clone().multiplyScalar( (newScaleX*ratio) );
    }


    public static debugViewAndScreen(): void
    {


        const debugView = 
        {
            visibleSize:          view.getVisibleSize(),
            visibleSizeInPixel:   view.getVisibleSizeInPixel(),
            visibleOriginInPixed: view.getVisibleOriginInPixel(),
            visibleOrigin:        view.getVisibleOrigin(),
            viewportRect:         view.getViewportRect(),
            resolutionPolicy:     view.getResolutionPolicy(),
            frameSize:            view.getFrameSize(),
            designResolutionSize: view.getDesignResolutionSize(),
            canvasSize:           view.getCanvasSize(),
            ratio: view.getDevicePixelRatio(),
        }
        // console.log(debugView);

        const debugScreen = 
        {
            windowSize: screen.windowSize,
            resolution: screen.resolution,
            devicePixelRatio: screen.devicePixelRatio
        }

        // console.log(debugScreen);

        console.log("[UIUtil][DebugViewAndScreen] = ", {
            view: debugView,
            screen: debugScreen,
        })


        console.log("-------------------------------")
    }

    public static isSizeZero(size: math.Size): boolean
    {
        return size.equals( UIUtil.sizeZero );
    }



}

