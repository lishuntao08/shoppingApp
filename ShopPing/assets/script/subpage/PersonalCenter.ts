import { _decorator, Component, EventTouch, find, Label, log, Node, Vec3, } from 'cc';
import { Common } from '../common/Common';
import { HttpHandle } from '../HttpHandle';
import LocalStorageManager from '../pulic/LocalStorageManager';
import { Dispatcher } from '../pulic/TableView/Dispatcher';
const { ccclass, property } = _decorator;
@ccclass('PersonalCenter')
export class PersonalCenter extends Component {

    private userName: Node;
    private orders: Node;
    private other: Node;
    private common: any;

    protected onLoad(): void {
        this.common = Common.getInstance();
        //获取用户名
        this.userName = find('Personage/Label', this.node);
        //获取订单
        this.orders = find('GrayBackground/Icon', this.node);
        //获取其他
        this.other = find('GrayBackground_2/Icon', this.node);

        Dispatcher.instance.add("eventLoginShow", this.eventLoginShow, this);        
    }

    protected onEnable(): void {
        this.eventLoginShow();
    }


    protected start() {
        //注册触摸事件
        this.orders.children.forEach(element => {
            element.on(Node.EventType.TOUCH_END, this.ordersTouch, this);
        });
        this.other.children.forEach(element => {
            element.on(Node.EventType.TOUCH_END, this.otherTouch, this);
        });
    }

    protected onDestroy(): void {
        Dispatcher.instance.remove("eventLoginShow", this);
    }

    private ordersTouch(event: EventTouch) {
        const nodeName = event.target.name;
        switch (nodeName) {
            case 'Pending':
                this.common.playTweenAnimation(this.node, 0.2, { position: new Vec3(720, 0, 0) }, null, null, null, () => {
                    this.common.OrderPageTitle = 'Pending';
                    this.node.removeFromParent();
                    find('Canvas').emit('OrderPage', 'Pending');
                })
                break;
            case 'Shipped':
                this.common.playTweenAnimation(this.node, 0.2, { position: new Vec3(720, 0, 0) }, null, null, null, () => {
                    this.common.OrderPageTitle = 'Shipped';
                    this.node.removeFromParent();
                    find('Canvas').emit('OrderPage', 'Shipped');
                })
                break;

            case 'Comleted':
                this.common.playTweenAnimation(this.node, 0.2, { position: new Vec3(720, 0, 0) }, null, null, null, () => {
                    this.common.OrderPageTitle = 'Comleted';
                    this.node.removeFromParent();
                    find('Canvas').emit('OrderPage', 'Comleted');
                })
                break;

            default:
                break;
        }
    }

    private otherTouch(event: EventTouch) {
        const nodeName = event.target.name;
        switch (nodeName) {
            case 'Addresses':
                log('Addresses');
                find('Canvas').emit('Address');

                break;
            case 'LogOut':
                log('LogOut');
                this.onClickLogOut();
                break;
            default:
                break;
        }
    }

    protected update(deltaTime: number) {

    }

    private onClickLogOut() {
        this.common.playTweenAnimation(this.node, 0.2, { position: new Vec3(720, 0, 0) }, null, null, null, () => {
            this.node.removeFromParent();
            HttpHandle.Instance.loginOutClearData();
            let info = LocalStorageManager.getInstance().getLocalAccountInfo();
            info.isAutoLgin = false;
            LocalStorageManager.getInstance().saveLocalAccountInfo(info);
            emitCanvasEvent('eventUpdateHeadContent');
            emitCanvasEvent('Login');
            emitCanvasEvent('eventLoginShow');
        })
    }

    private eventLoginShow() {
        if (HttpHandle.Instance.UserData) {
            this.userName.getComponent(Label).string = HttpHandle.Instance.UserData.nick_name;
            this.userName.off(Node.EventType.TOUCH_END);
            this.orders.parent.active = true;
            this.other.parent.active = true;
        } else {
            this.orders.parent.active = false;
            this.other.parent.active = false;
            this.userName.getComponent(Label).string = "Log in";
            this.userName.off(Node.EventType.TOUCH_END);
            this.userName.on(Node.EventType.TOUCH_END, () => {
                this.node.removeFromParent();
                emitCanvasEvent('Login');
            }, this);
        }
    }
}


