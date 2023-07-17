import { Vec3, _decorator,Node, find, tween, UIOpacity, UITransform, Label } from 'cc';
import { Common } from './Common';
const { ccclass, property } = _decorator;

@ccclass('AlertManagers')
export class AlertManagers {
    
    private static instance: AlertManagers; // 弹窗管理类的唯一实例
    private popupNode: Node; // 弹窗节点的父节点
    private currentPopup: Node; // 当前显示的弹窗节点
    private maskNode: Node; // 遮罩节点 （黑色遮罩）
    private animationDuration: number; // 弹窗动画的持续时间
    private animationExecute: number; // 弹窗动画的执行时间
    private textContent: string = '';   //提示框文本内容
    private Common: Common;

    public constructor() {
        this.Common = Common.getInstance();
        // super();

        this.popupNode = null;
        this.currentPopup = null;
        this.maskNode = null;
        this.animationDuration = null;
        this.animationExecute = null;
      }
      
    /**
     * 获取弹窗管理类的唯一实例
     */
    public static getInstance(): AlertManagers {
        if (!AlertManagers.instance) {
            AlertManagers.instance = new AlertManagers();
        }
        return AlertManagers.instance;
    }

    /**
     * 设置弹窗节点
     */
    public setCurrentPopup(node: Node): void {
        this.currentPopup = node;
    }

    /**
     * 设置遮罩节点
     * @param node 遮罩节点
     */
    public setMaskNode(node: Node): void {
        this.maskNode = node;
    }

    /**
     * 设置弹窗动画的持续时间
     * @param duration 动画持续时间（秒）
     */
    public setAnimationDuration(duration: number): void {
        this.animationDuration = duration;
    }

    /**
     * 设置弹窗动画的执行时间
     * @param duration 动画执行时间（秒）
     */
    
    public setAnimationExecute(execute: number): void {
        this.animationExecute = execute;
    }

    /**
     * 设置弹窗动画的类型
     * @param type 动画类型
     */
    // public setAnimationType(type: string): void {
    //     this.animationType = type;
    // }

    
    /**
     * 设置弹窗tips 的文本
     * @param text 文本内容
     */
    public setTextContent(text: string): void {
        this.textContent = text;
    }
    
    // //关闭弹窗
    // public hidePopup() {
    //     console.log(this.currentPopup,'++=');
    //     // this.currentPopup.destroy();
    // }

    //展示弹窗      弹窗类型
    public showTips (alertType:string) {

        switch (alertType) {
            case 'tips':
                    const opacityComponent = this.currentPopup.getComponent(UIOpacity);
                    this.Common.playTweenAnimation(this.currentPopup,this.animationExecute,{position:new Vec3(0,50,0)},1,this.animationExecute,{position: new Vec3(0,100,0)},null)
                    // this.playTweenAnimation(opacityComponent,this.animationExecute,{opacity: 255},1,this.animationExecute,{opacity: 0},()=>{
                    //     console.log('走了')
                    //     find('Canvas/Camera/tips').getChildByName(this.currentPopup.name).destroy();
                    // })
                    // // 获取所有已存在的提示框节点
                    // const existingPopups = find('Canvas/Camera/tips').children.filter(child => child.name === 'alert');
                    // // 遍历已存在的提示框节点，将它们依次向上移动
                    // existingPopups.forEach((popup) => {
                    //     this.playTweenAnimation(popup,this.animationExecute,{ position: new Vec3(0, 100, 0)});
                    // })
                    // console.log(this.textContent,'内容')
                    // this.currentPopup.getComponent(Label).string = this.textContent;
                break;

            case 'ordinary':
                this.maskNode.active = true;
                this.maskNode.setSiblingIndex(3);
                this.Common.playTweenAnimation(this.currentPopup,this.animationExecute,{scale: new Vec3(0.5,0.5,1)},null,this.animationDuration,{scale: new Vec3(1,1,1)});
                break;
        
            default:
                break;
        }

      
    }

    //
}


