import { _decorator, Component, find, Label, Node, NodeEventType, PageView, UITransform } from 'cc';
const { ccclass, property } = _decorator;
@ccclass('CommodityParticulars')
export class CommodityParticulars extends Component {

    protected pageView: Node;
    //当前页下标
    protected currentPageIndex: number;
    //轮播图总长度
    protected totalPages: any;

    protected shopTitle: Node;
    protected shopContent: Node;
    protected shopSize: Node;
    protected shopMoney: Node;
    protected shopSum: Node;
    protected shopAdd: Node;
    protected shopMinus: Node;
    protected shopOrder: Node;
    //数量默认为1
    protected num :number = 1;
    protected returnButton: Node;

    protected onLoad(): void {
        //获取轮播图
        this.pageView = find('PageView',this.node);
        //获取商品标题
        this.shopTitle = find('GreyBottom/Title',this.node);
        //获取商品介绍
        this.shopContent = find('GreyBottom/Content',this.node);
        //获取商品价格
        this.shopMoney = find('GreyBottom/Money',this.node);
        //获取尺码
        this.shopSize = find('GreyBottom/Size',this.node);
        //获取数量
        this.shopSum = find('GreyBottom/Number/Sum',this.node);
        //获取+号
        this.shopAdd = find('GreyBottom/Number/Add',this.node);
        //获取-号
        this.shopMinus = find('GreyBottom/Number/Minus',this.node);
        //获取返回按钮
        this.returnButton = find('Return',this.node);
        //获取下单按钮
        this.shopOrder = find('Button',this.node);

        console.log(this.pageView,'轮播图图片')
    }

    
    protected onEnable() {
        console.log(123)
        this.showInformation();
        this.selfAdaption();
        find('Canvas/Conten/Foot').active = false;

    }

    protected start(): void {
        this.currentPageIndex = 0;
        this.totalPages = this.pageView.getComponent(PageView).getPages().length;
        this.schedule(this.autoScroll, 3);
        //注册添加数量事件
        this.shopAdd.on(Node.EventType.TOUCH_END,this.addShopTouch,this);
        //注册减少数量事件
        this.shopMinus.on(Node.EventType.TOUCH_END,this.minusShopTouch,this);
        //注册返回事件
        this.returnButton.on(Node.EventType.TOUCH_END,this.returnPage,this);
        //注册下单事件
        this.shopOrder.on(Node.EventType.TOUCH_END,this.shopOrderTouch,this);

        this.shopSize.children.forEach(element => {
            element.on(Node.EventType.TOUCH_END,this.selectSize,this);
        });
    }
    protected shopOrderTouch(TOUCH_END: NodeEventType, shopOrderTouch: any, arg2: this) {
        console.log(this.node.parent,'下单，跳转下单页面，若未登录则跳转登录页面');
        this.node.removeFromParent();
        find('Canvas').emit('OrderPayment');
        
    }
    
    protected returnPage(TOUCH_END: NodeEventType, returnPage: any, arg2: this) {
        console.log('返回');  
        this.node.removeFromParent();
        find('Canvas').emit('Login');      
    }
   
    //选择尺码
    protected selectSize() {
        console.log('选择尺码');
    }

    //减少数量
    protected minusShopTouch(TOUCH_END: NodeEventType, minusShopEnd: any, arg2: this) {
        this.num -= 1;

    }

    //添加数量
    protected addShopTouch(TOUCH_END: NodeEventType, addShopEnd: any) {
        this.num += 1;

        // this.ShopSum.getComponent(Label).string = b.toString();
    }

    //滚动自适应
    protected selfAdaption () {
        const contentNode = find('GreyBottom/ScrollView/view/content', this.node);
        const itemNode = find('GreyBottom/ScrollView/view/content/item', this.node);
        contentNode.getComponent(UITransform).height = itemNode.getComponent(UITransform).height;
    }

    //轮播动画
    protected autoScroll() {
        this.currentPageIndex++;
        if (this.currentPageIndex >= this.totalPages) {
            this.currentPageIndex = 0;
        }

        this.pageView.getComponent(PageView).scrollToPage(this.currentPageIndex, 0.5);
    }

    //展示页面信息
    protected showInformation() {
        

    }
    
    update(deltaTime: number) {
        //展示
        this.shopSum.getComponent(Label).string = this.num.toString();

        
    }
}


