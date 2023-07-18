import { _decorator, Component, find, log, Node, Vec3, } from 'cc';
import { Common } from '../common/Common';
const { ccclass, property } = _decorator;

@ccclass('PersonalCenter')
export class PersonalCenter extends Component {

    protected userName: Node;
    protected orders: Node;
    protected other: Node;
    protected common: any;
    
    protected onLoad(): void {
        this.common = Common.getInstance();
        //获取用户名
        this.userName = find('Personage/Label',this.node);
        //获取订单
        this.orders = find('GrayBackground/Icon',this.node);
        //获取其他
        this.other = find('GrayBackground_2/Icon',this.node);

    }
    
    protected onEnable(): void {
    
    }

    protected start() {
        //注册触摸事件
        this.orders.children.forEach(element => {
            element.on(Node.EventType.TOUCH_END,this.ordersTouch,this);
        });
        this.other.children.forEach(element => {
            element.on(Node.EventType.TOUCH_END,this.otherTouch,this);
        });
    }

    protected ordersTouch(TOUCH_END: any, ordersTouch: any, arg2: this) {
        const nodeName = TOUCH_END.target.name;
        switch (nodeName) {
            case 'Pending':
                this.common.playTweenAnimation(this.node,0.2,{ position: new Vec3(720,0,0)},null,null,null,()=>{
                    this.node.removeFromParent();
                    find('Canvas').emit('OrderPage','Pending');

                })
                break;
            case 'Shipped':
                this.common.playTweenAnimation(this.node,0.2,{ position: new Vec3(720,0,0)},null,null,null,()=>{
                    this.node.removeFromParent();
                    find('Canvas').emit('OrderPage','Shipped');
                })
                break;

            case 'Comleted':
                this.common.playTweenAnimation(this.node,0.2,{ position: new Vec3(720,0,0)},null,null,null,()=>{
                    this.node.removeFromParent();
                    find('Canvas').emit('OrderPage','Comleted');
                })
                break;

            default:
                break;
        }
    }

    protected otherTouch(TOUCH_END: any, ordersTouch: any, arg2: this) {
            
        const nodeName = TOUCH_END.target.name;
        switch (nodeName) {
            case 'Addresses':
                log('Addresses');
                break;
            case 'LogOut':
                log('LogOut');
                this.common.playTweenAnimation(this.node,0.2,{ position: new Vec3(720,0,0)},null,null,null,()=>{
                    this.node.removeFromParent();
                    find('Canvas').emit('Login');
                })
                break;
            default:
                break;
        }
    }

    update(deltaTime: number) {
        
    }
}


