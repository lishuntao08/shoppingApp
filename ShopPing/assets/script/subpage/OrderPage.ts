import { _decorator, Component, EventTouch, find, instantiate, Label, log, Node, NodeEventType, ScrollView, UITransform, Vec3 } from 'cc';
import { Common } from '../common/Common';
import LocalStorageManager from '../pulic/LocalStorageManager';
const { ccclass, property } = _decorator;

@ccclass('OrderPage')
export class OrderPage extends Component {

    protected returnButton: any;
    protected common: any;
    protected scrollView: Node;
    protected orderList: Node;
    protected orderFormMessage: Node;
    protected orderPageTitle: Node;

    protected onLoad(): void {
        this.common = Common.getInstance();
        //获取返回按钮
        this.returnButton = find('Return',this.node);
        //获取滚动条
        this.scrollView = find('ScrollView',this.node);
        //获取订单列表
        this.orderList = find('ScrollView/view/content/Layout',this.node);
        //获取订单信息节点
        this.orderFormMessage = find('ScrollView/view/content/Layout/GrayBackground',this.node);
        //获取订单页标题
        this.orderPageTitle = find('Title',this.node);
        
    }

    protected onEnable(): void {
        //展示页面信息
        this.showInformation();
        //滚动条自适应
        this.selfAdaption();

 
    }
    protected showInformation() {
        // 获取当前需要展示的节点数量
        let nodeCount = 3; // 假设需要展示的节点数量为3
        // 获取原始节点的父节点
        let parentNode = this.orderFormMessage.parent;
        // 获取原始节点在父节点中的索引
        // let originalIndex = parentNode.children.indexOf(this.orderFormMessage);
        // 移除原始节点
        this.orderFormMessage.removeFromParent();
    
        // 根据需要展示的节点数量进行复制
        for (let index = 0; index < nodeCount; index++) {
            // 克隆节点
            const clonedNode = instantiate(this.orderFormMessage);
            // 设置克隆节点的位置和父节点
            clonedNode.parent = parentNode;
            // 将克隆节点插入到原始节点之后
            // parentNode.insertChild(clonedNode, originalIndex + index + 1);
        }

        
        // find('Canvas').on('OrderPage', (event: any) => {
        //     this.orderPageTitle.getComponent(Label).string = event;
        //       log(event,'------------------')
  
        //   });

        let orderInfo = LocalStorageManager.getInstance().getOrders();
        console.log(orderInfo,'订单')
    }
    
    protected selfAdaption () {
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
    protected returnPage (event: EventTouch) {
        this.common.playTweenAnimation(this.node,0.2,{ position: new Vec3(720,0,0)},null,null,null,()=>{
            this.node.removeFromParent();
            find('Canvas').emit('PersonalCenter');
        })
    }

    update(deltaTime: number) {
    }
}


