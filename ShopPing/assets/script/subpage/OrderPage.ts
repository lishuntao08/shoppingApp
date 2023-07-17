import { _decorator, Component, find, Node, NodeEventType, ScrollView, UITransform, Vec3 } from 'cc';
import { Common } from '../common/Common';
const { ccclass, property } = _decorator;

@ccclass('OrderPage')
export class OrderPage extends Component {

    protected returnButton: any;
    protected common: any;
    protected scrollView: Node;
    protected orderList: Node;

    protected onLoad(): void {
        this.common = Common.getInstance();
        //获取返回按钮
        this.returnButton = find('Return',this.node);
        //获取滚动条
        this.scrollView = find('ScrollView',this.node);
        //获取订单列表
        this.orderList = find('ScrollView/view/content/Layout',this.node);
    }

    protected onEnable(): void {
        //展示页面信息
        this.showInformation();
        //滚动条自适应
        this.selfAdaption();
    }
    protected showInformation() {
        
    }
    
    selfAdaption () {
        // 获取内容节点
        const contentNode = this.scrollView.getComponent(ScrollView).content;
        // 获取内容节点的子节点数量
        const itemCount = this.orderList.children.length;
        // 获取每个子节点的高度
        const itemHeight = 363;
        // 计算内容节点的总高度
        const contentHeight = itemCount * itemHeight;
        // 设置滚动条的滚动区域大小
        contentNode.getComponent(UITransform).height = contentHeight;

    }
    
    protected start() {
        //注册返回事件
        this.returnButton.on(Node.EventType.TOUCH_END,this.returnPage,this);

    }
    protected returnPage (TOUCH_END: NodeEventType, returnPage: any, arg2: this) {
        this.common.playTweenAnimation(this.node,0.2,{ position: new Vec3(720,0,0)},null,null,null,()=>{
            this.node.removeFromParent();
            find('Canvas').emit('OrderPayment');
        })
    }

    update(deltaTime: number) {
        
    }
}


