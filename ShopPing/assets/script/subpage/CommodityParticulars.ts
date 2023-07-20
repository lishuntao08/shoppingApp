import { _decorator, Color, Component, EventTouch, find, Label, log, Node, NodeEventType, PageView, path, ScrollView, Sprite, UITransform, v2, v3, Vec3 } from 'cc';
import { DataCofnig, GoodTypesDes, TypesSize } from '../DataConfig';
import { CocosTool } from '../pulic/CocosTool';
import { Common } from '../common/Common';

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
    protected num: number = 1;
    protected returnButton: Node;

    //当前选择的尺码
    protected size: string = 'S';
    //商品信息
    protected shopInfo: any;
    protected common: Common;

    protected onLoad(): void {
        this.common = Common.getInstance();
        //获取轮播图
        this.pageView = find('ScrollView/view/content/PageView', this.node);
        //获取商品标题
        this.shopTitle = find('ScrollView/view/content/GreyBottom/Title', this.node);
        //获取商品介绍
        this.shopContent = find('ScrollView/view/content/GreyBottom/ScrollView/view/content/item', this.node);
        //获取商品价格
        this.shopMoney = find('ScrollView/view/content/GreyBottom/Money', this.node);
        //获取尺码
        this.shopSize = find('ScrollView/view/content/GreyBottom/Size', this.node);
        //获取数量
        this.shopSum = find('ScrollView/view/content/GreyBottom/Number/Sum', this.node);
        //获取+号
        this.shopAdd = find('ScrollView/view/content/GreyBottom/Number/Add', this.node);
        //获取-号
        this.shopMinus = find('ScrollView/view/content/GreyBottom/Number/Minus', this.node);
        //获取返回按钮
        this.returnButton = find('Return', this.node);
        //获取下单按钮
        this.shopOrder = find('Button', this.node);

        // console.log(this.pageView, '轮播图图片')
    }


    protected onEnable() {
        this.showInformation();
        find('Canvas/Content/Foot').active = false;

    }

    protected start(): void {
        this.currentPageIndex = 0;
        this.totalPages = this.pageView.getComponent(PageView).getPages().length;
        this.schedule(this.autoScroll, 3);
        //注册添加数量事件
        this.shopAdd.on(Node.EventType.TOUCH_END, this.addShopTouch, this);
        //注册减少数量事件
        this.shopMinus.on(Node.EventType.TOUCH_END, this.minusShopTouch, this);
        //注册返回事件
        this.returnButton.on(Node.EventType.TOUCH_END, this.returnPage, this);
        //注册下单事件
        this.shopOrder.on(Node.EventType.TOUCH_END, this.shopOrderTouch, this);

        this.shopSize.children.forEach(element => {
            element.on(Node.EventType.TOUCH_END, this.selectSize, this);
        });
    }
    protected shopOrderTouch(event: EventTouch) {
        console.log(this.node.parent, '下单，跳转下单页面，若未登录则跳转登录页面');
        //存入尺码
        this.shopInfo.Size = this.size;
        //存入数量
        this.shopInfo.Number = this.num;
        log(this.shopInfo, '商品信息');

        this.node.removeFromParent();
        find('Canvas').emit('OrderPayment');
        //传入信息
        find('Canvas').emit('OrderPaymentMesage', this.shopInfo);


    }

    protected returnPage(event: EventTouch) {
        console.log('返回');
        this.currentPageIndex = 0;
        this.node.removeFromParent();     
        const scrollView = find('ScrollView',this.node).getComponent(ScrollView);
        scrollView.scrollToOffset(v2(0,0), 0);
    }

    //选择尺码
    protected selectSize(event: EventTouch) {
        this.shopSize.children.forEach(child => {
            child.children[0].active = false;
        });
        event.target.children[0].active = true;
        this.size = event.target.children[1].getComponent(Label).string;
    }

    //减少数量
    protected minusShopTouch(event: EventTouch) {
        if (this.num > 1) {
            this.num -= 1;
        }
    }

    //添加数量
    protected addShopTouch(event: EventTouch) {
        this.num += 1;

        // this.ShopSum.getComponent(Label).string = b.toString();
    }

    //滚动自适应
    protected selfAdaption() {
        const contentNode = find('ScrollView/view/content/GreyBottom/ScrollView/view/content', this.node);
        const itemNode = find('ScrollView/view/content/GreyBottom/ScrollView/view/content/item', this.node);
        contentNode.getComponent(UITransform).height = itemNode.getComponent(UITransform).height;
        console.log(contentNode.getComponent(UITransform).height,itemNode.getComponent(UITransform).height,'------------------------------>')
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
    protected async showInformation() {
        let id = this.common.CurGoodId;
        let shopMesage = DataCofnig[id - 1];
        let shopType = GoodTypesDes[shopMesage.goodType];
        let shopSize = TypesSize[shopMesage.goodType];
        let paths = [
            `items/${shopType}/${id}/1`,
            `items/${shopType}/${id}/2`,
            `items/${shopType}/${id}/3`
        ];

        let promises = paths.map(path => CocosTool.Instance.asyncLoadSprites(path));
        let sprites = await Promise.all(promises);

        // 创建一个新的对象并存入信息
        this.shopInfo = {
            ProductName: shopMesage.name,
            Money: '₱ ' + shopMesage.prc.toString(),
            sprites: sprites,
            shopType: shopType
        };

        this.shopTitle.getComponent(Label).string = shopMesage.name;
        this.shopContent.getComponent(Label).string = shopMesage.info;
        this.shopMoney.getComponent(Label).string = '₱ ' + shopMesage.prc.toString();

        for (let i = 0; i < this.shopSize.children.length; i++) {
            let childNode = this.shopSize.children[i].getChildByName('Label'); // 获取对应的子节点

            if (i < shopSize.length) {
                let label = childNode.getComponent(Label); // 获取子节点上的 Label 组件
                label.string = shopSize[i]; // 设置 Label 组件的文本内容
            } else {
                childNode.parent.active = false; // 将剩余的子节点的 active 属性设为 false
            }
        }

        this.shopInfo.sprites.forEach((spriteFrame, index) => {
            let spriteNode = find('view/content', this.pageView).children[index];
            console.log(this.pageView,'>>>>')

            if (spriteNode) {
                let sprite = spriteNode.getComponent(Sprite);
                if (sprite) {
                    sprite.spriteFrame = spriteFrame;
                }
            }
        });
    }

    update(deltaTime: number) {
        //展示
        this.shopSum.getComponent(Label).string = this.num.toString();
        this.common.truncateText(this.shopTitle, 100)
        this.selfAdaption();

    }
}


