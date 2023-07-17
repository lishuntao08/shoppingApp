import { _decorator, Component, find, Node, NodeEventType, Vec3 } from 'cc';
import { Common } from '../common/Common';
const { ccclass, property } = _decorator;

@ccclass('OrderPayment')
export class OrderPayment extends Component {

    protected returnButton: any;
    protected common: Common;

    protected onLoad(): void {
        this.common = Common.getInstance();
        this.returnButton = find('Return',this.node);
        
    }

    protected start() {
        //注册返回事件
        this.returnButton.on(Node.EventType.TOUCH_END,this.returnPage,this);
    }

    returnPage(TOUCH_END: NodeEventType, returnPage: any, arg2: this) {
        console.log('返回');        
        // this.node.removeFromParent();
        this.common.playTweenAnimation(this.node,0.5,{ position: new Vec3(720,0,0)},null,null,null,()=>{
            find('Canvas').emit('CommodityParticulars')
        })


    }

    protected update(deltaTime: number) {
        
    }
}


