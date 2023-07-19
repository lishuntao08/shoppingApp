import { _decorator, Component, instantiate, Node, Prefab, log, EventTarget, find, View, tween, v3, Vec2, Vec3, Widget } from 'cc';
import UiManager from '../common/UiManager';
import ScriptManagement from '../common/ScriptManagement';
import { AlertManagers } from '../common/AlertManagers';
import { Common } from '../common/Common';
import Toast from '../pulic/Toast';

const { ccclass, property } = _decorator;

@ccclass('Manager')
export class Manager extends Component {

    protected eventTarget = new EventTarget();
    protected uiView: UiManager;
    protected scriptManagement: ScriptManagement;
    protected alertManagers: AlertManagers;
    protected common: Common;

    protected onLoad(): void {
        //加载子模块  视图
        this.uiView = UiManager.getInstance();
        //加载脚本
        this.scriptManagement = new ScriptManagement();
        this.common = Common.getInstance();
        // this.AlertManagers = AlertManagers.getInstance();
        this.createEntry();
    }

    protected async start() {
        //初始化游戏资源
        // this.uiView.init();
        // //因为是异步所以延迟执行，防止资源未加载完成
        // setTimeout(() => {
        //     //加载登录页
        //     this.createPage();
        //     this.addAllViewScripts();
        // },1000)
        // //监听事件  控制页面展示
        // this.eventListening();

        //初始化游戏资源
        await this.uiView.init();
        //加载登录页
        // this.createPage();
        this.addAllViewScripts();
        //监听事件  控制页面展示
        this.eventListening();

        // this.scheduleOnce(() => {
        //     Toast.show("1111111111111111");
        // }, 5);

    }

    protected eventListening() {
        //频道      节点        路径            //隐藏Page节点或显示
        this.monitorMessage('AddAddress', 'AddAddress', 'Content/Page', true);
        this.monitorMessage('Address', 'Address', 'Content/Page', true);
        this.monitorMessage('CommodityParticulars', 'CommodityParticulars', 'Content/Main', false);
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
    protected createPage() {
        const CommodityParticulars = this.uiView.getPrefabFromPool('CommodityParticulars') as Node;
        CommodityParticulars.parent = find('Canvas/Content/Page');

    }

    //加载首页
    private async createEntry() {
        await this.uiView.loadView('Entry', "prefab/Entry", Prefab);
        const entryUI = this.uiView.getPrefabFromPool('Entry') as Node;
        entryUI.addComponent(entryUI.name);
        entryUI.parent = find("Content/Main", this.node);
        entryUI.getComponent(Widget).updateAlignment();
    }
}


