import { _decorator, Component, find, log, Node, NodeEventType, Vec3 } from 'cc';
import { Common } from '../common/Common';
const { ccclass, property } = _decorator;

@ccclass('Address')
export class Address extends Component {
    protected returnButton: any;
    protected common: any;
    protected addAddressButton: Node;
    protected addressList: Node;
    protected delAddress: Node;

    protected onLoad(): void {
        this.common = Common.getInstance();
         //获取返回按钮
        this.returnButton = find('Return',this.node);
        //获取新增地址按钮
        this.addAddressButton = find('AddAddress',this.node);
        //获取选择地址列表
        this.addressList = find('Layout',this.node);
        //获取删除地址按钮
        this.delAddress = find('Layout/GrayBackground/Delete',this.node);
    }

    protected onEnable(): void {
        log('1111111');
        
        
    }
    protected onDisable(): void {
        // find('Canvas').off('AddAddressMesage');
        
    }
    
    protected start() {
        //注册返回事件
        this.returnButton.on(Node.EventType.TOUCH_END,this.returnPage,this);
        //注册新增地址按钮事件
        this.addAddressButton.on(Node.EventType.TOUCH_END,this.addAddressTouch,this);
        //注册删除地址事件
        this.delAddress.on(Node.EventType.TOUCH_END,this.delAddressTouch,this);
        this.addressList.children.forEach(element => {
            element.on(Node.EventType.TOUCH_END,this.selectAddressTouch,this);
        });
    }

    //删除地址
    protected delAddressTouch(TOUCH_END: any, delAddressTouch: any, arg2: this) {
        TOUCH_END.propagationStopped = true;
        log('删除地址');
    }

    //选择地址
    protected selectAddressTouch (TOUCH_END: NodeEventType, selectAddressTouch: any, arg2: this) {
        log('选择地址');
    }
    
    protected addAddressTouch (TOUCH_END: NodeEventType, addAddressTouch: any, arg2: this) {
        this.node.removeFromParent();
        find('Canvas').emit('AddAddress');
    }

    protected returnPage(TOUCH_END: NodeEventType, returnPage: any, arg2: this) {
        console.log('返回');        
        this.common.playTweenAnimation(this.node,0.2,{ position: new Vec3(720,0,0)},null,null,null,()=>{
            this.node.removeFromParent();
            find('Canvas').emit('OrderPayment');
        })
    }

    update(deltaTime: number) {
        
    }
}


