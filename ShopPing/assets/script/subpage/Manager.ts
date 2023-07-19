import { _decorator, Component, instantiate, Node, Prefab, log, EventTarget, find, View, tween, v3, Vec2, Vec3, Widget, Label, BlockInputEvents, UIOpacity, EventTouch } from 'cc';
import UiManager from '../common/UiManager';
import ScriptManagement from '../common/ScriptManagement';
import { AlertManagers } from '../common/AlertManagers';
import { Common } from '../common/Common';
import { HttpHandle } from '../HttpHandle';
import LocalStorageManager from '../pulic/LocalStorageManager';

const { ccclass, property } = _decorator;

@ccclass('Manager')
export class Manager extends Component {

    protected eventTarget = new EventTarget();
    protected uiView: UiManager;
    protected scriptManagement: ScriptManagement;
    protected alertManagers: AlertManagers;
    protected common: Common;

    private mainNode: Node = null;
    private pageNode: Node = null;

    protected onLoad(): void {
        this.mainNode = find("Content/Main", this.node);
        this.pageNode = find("Content/Page", this.node);

        this.checkAutoLogin();
        //加载子模块  视图
        this.uiView = UiManager.getInstance();
        //加载脚本
        this.scriptManagement = new ScriptManagement();
        this.common = Common.getInstance();
        // this.AlertManagers = AlertManagers.getInstance();
        this.createEntry();
    }

    private checkAutoLogin() {
        let info = LocalStorageManager.getInstance().getLocalAccountInfo();
        if (info.isAutoLgin && info.userName != "" && info.passward != "") {
            HttpHandle.Instance.sendDebugLogin(info.userName, info.passward, this.initUIEvent.bind(this))
        } else {
            this.initUIEvent();
        }
    }

    protected async start() {
        //初始化游戏资源
        await this.uiView.init();
        this.addAllViewScripts();
        //监听事件  控制页面展示
        this.eventListening();

    }

    protected eventListening() {
        //频道      节点        路径            //隐藏Page节点或显示
        this.monitorMessage('AddAddress', 'AddAddress', 'Content/Page', true);
        this.monitorMessage('Address', 'Address', 'Content/Page', true);
        this.monitorMessage('CommodityParticulars', 'CommodityParticulars', 'Content/Page', true);
        this.monitorMessage('Login', 'Login', 'Content/Page', true);
        this.monitorMessage('OrderPage', 'OrderPage', 'Content/Page', true);
        this.monitorMessage('OrderPayment', 'OrderPayment', 'Content/Page', true);
        this.monitorMessage('PersonalCenter', 'PersonalCenter', 'Content/Main', false);
        this.monitorMessage('Register', 'Register', 'Content/Page', true);
    }

    /** 
         @param eventName 监听名称
         @param prefabName 预制体名称
         @param animationTime 弹窗动画执行时间
         @param maskNodeFlag 是否开启遮罩背景
         @param popupType 弹窗类型

    */
    //加载对应预制体  如果是弹窗则需要设置动画的一些属性
    protected monitorMessage(eventName: string, prefabName: string, nodePath: any, show: boolean, animationTime?: number, maskNodeFlag?: boolean, popupType?: string): void {
        this.node.on(eventName, (event: any) => {
            find('Content/Page', this.node).active = show;
            const prefab = this.uiView.getPrefabFromPool(prefabName) as Node;
            this.common.playTweenAnimation(prefab, 0.2, { position: new Vec3(0, 0, 0) }, null, null, null)
            prefab.parent = find(nodePath, this.node);
            let block = prefab.getComponent(BlockInputEvents);
            if (!block) {
                prefab.addComponent((BlockInputEvents));
            }
            // let wid = prefab.getComponent(Widget);
            // if (wid) {
            //     wid.top = 0;
            //     wid.bottom = 0;
            //     wid.updateAlignment();
            // }
            //加弹出动画
            //   this.showPopup(prefab, animationTime, maskNodeFlag, popupType);
            // log(event,'------------------')

        });
    }


    // 给所有视图添加脚本
    protected addAllViewScripts() {
        this.uiView.viewPrefabs.forEach((node, viewName) => {
            const scriptName = viewName;
            const scriptComponent = this.scriptManagement.scriptDict.get(scriptName);
            if (scriptComponent) {
                node.addComponent(scriptComponent);
                //     // 可以在这里对脚本组件进行进一步的设置或操作
            }
        });
    }

    //加载首页
    private async createEntry() {
        await this.uiView.loadView('Entry', "prefab/Entry", Prefab);
        const entryUI = this.uiView.getPrefabFromPool('Entry') as Node;
        entryUI.addComponent(entryUI.name);
        entryUI.parent = find("Content/Main", this.node);
        entryUI.getComponent(Widget).updateAlignment();
        this.onClickBackHome();
    }

    private initUIEvent() {
        this.node.on("eventCleanAllPage", this.eventCleanAllPage, this);
        this.node.on("eventUpdateHeadContent", this.eventUpdateHeadContent, this);

        this.eventUpdateHeadContent();

        let HeadNode = find("Content/Head", this.node);
        let WebName = find("WebName", HeadNode);
        WebName.getComponent(Label).string = "ChicCloset";
        WebName.on(Node.EventType.TOUCH_END, this.onClickBackHome, this);
        find("lay/CustomerService", HeadNode).on(Node.EventType.TOUCH_END, this.onClickOpenIM, this);

        if (!HttpHandle.Instance.UserData) {
            find("lay/Content", HeadNode).on(Node.EventType.TOUCH_END, this.onClickLogin, this);
        }

        find("Content/Foot/HomePage", this.node).on(Node.EventType.TOUCH_END, this.onClickBackHome, this);
        find("Content/Foot/Personage", this.node).on(Node.EventType.TOUCH_END, this.onClickPersonalCenter, this);
    }

    private onClickBackHome(event: EventTouch = null) {//回主页
        this.pageNode.removeAllChildren();

        if (this.mainNode.children.length > 0) {
            this.mainNode.children[0].active = true;
            for (let i = 1; i < this.mainNode.children.length; i++) {
                this.mainNode.children[i].removeFromParent();
            }
        }

        find("Content/Foot/HomePage", this.node).getComponent(UIOpacity).opacity = 255;
        find("Content/Foot/Personage", this.node).getComponent(UIOpacity).opacity = 180;
    }

    private onClickPersonalCenter(event: EventTouch = null) {//到用户中心
        this.pageNode.removeAllChildren();

        this.mainNode.children[0].active = false;
        emitCanvasEvent("PersonalCenter");

        find("Content/Foot/HomePage", this.node).getComponent(UIOpacity).opacity = 180;
        find("Content/Foot/Personage", this.node).getComponent(UIOpacity).opacity = 255;
    }

    private onClickOpenIM() {//打开IM

    }

    private onClickLogin() {//打开登录
        emitCanvasEvent("Login");
    }

    private eventCleanAllPage() {
        this.pageNode.removeAllChildren();
    }

    private eventUpdateHeadContent() {
        let lab = find("Content/Head/lay/Content", this.node).getComponent(Label);
        if (HttpHandle.Instance.UserData) {
            lab.string = HttpHandle.Instance.UserData.nick_name;
        } else {
            lab.string = "Log in";
        }
    }
}

window.emitCanvasEvent = function () {
    //向自己封闭的管理器中也分发
    find("Canvas").emit(arguments[0]);
}