import { _decorator, Component, EventTouch, find, instantiate, Label, log, Node, NodeEventType, ScrollView, Sprite, UITransform, Vec3 } from 'cc';
import { Common } from '../common/Common';
import LocalStorageManager from '../pulic/LocalStorageManager';
const { ccclass, property } = _decorator;
import { DataCofnig, GoodTypesDes, TypesSize } from '../DataConfig';
import UiManager from '../common/UiManager';
import { CocosTool } from '../pulic/CocosTool';

@ccclass('OrderPage')
export class OrderPage extends Component {

    protected returnButton: any;
    protected common: any;
    protected scrollView: Node;
    protected orderList: Node;
    protected orderFormMessage: Node;
    protected orderPageTitle: Node;
    protected uiView: UiManager;

    protected onLoad(): void {
        this.uiView = UiManager.getInstance();
        this.common = Common.getInstance();
        // //获取返回按钮
        this.returnButton = find('Return', this.node);
        // //获取滚动条
        // this.scrollView = find('ScrollView',this.node);
        // //获取订单列表
        this.orderList = find('ScrollView/view/Layout', this.node);
        // //获取订单信息节点
        // this.orderFormMessage = find('ScrollView/view/content/GrayBackground',this.node);
        // //获取订单页标题
        this.orderPageTitle = find('Title', this.node);

    }

    protected onEnable(): void {
        //展示页面信息
        this.showInformation();
        //滚动条自适应
        // this.selfAdaption();


    }
    protected async loadShopInformationById(id: number) {
        let shopMesage = DataCofnig[id - 1];
        let shopType = GoodTypesDes[shopMesage.goodType];
        let paths = [
            `items/${shopType}/${id}/1`,
        ];

        log(id, '-------------------')
        let promises = paths.map(path => CocosTool.Instance.asyncLoadSprites(path));
        let sprites = await Promise.all(promises);

        return sprites;
    }

    protected async showInformation() {
        this.orderList.removeAllChildren();
        this.orderPageTitle.getComponent(Label).string = this.common._orderPageTitle;
        let orderInfo = LocalStorageManager.getInstance().getOrders();
        log(orderInfo, '本地信息')
        for (let i = 0; i < orderInfo.length; i++) {
            // 获取预制体
            var originalPrefab = this.uiView.getPrefabFromPool('GrayBackground_order') as Node;
            var prefab = instantiate(originalPrefab);
            log(orderInfo[i].Address, '地址')
            // 设置克隆预制体的位置和父节点
            prefab.parent = this.orderList;
            let shopImg = await this.loadShopInformationById(orderInfo[i].Id);

            //     // 赋值
            Object.keys(orderInfo[i]).forEach(key => {
                let nodeKey = (['Name', 'NumberType', 'PhoneNumber'] as any).includes(key) ? 'icon/' + key : key;
                let node = find(nodeKey, prefab);
                if (node && node.getComponent(Label)) {
                    log(key, '??');
                    if (key === 'ProductName') {
                        node.getComponent(Label).string = orderInfo[i][key];
                        this.common.truncateText(node, 50);
                    } else if (key === 'Picture') {
                        node.getComponent(Sprite).spriteFrame = shopImg[0];
                    } else {
                        node.getComponent(Label).string = orderInfo[i][key];
                    }

                }
            });
            log(shopImg, '商品图片')
        }

    }


    protected selfAdaption() {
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
        this.returnButton.on(Node.EventType.TOUCH_END, this.returnPage, this);
    }
    protected returnPage(event: EventTouch) {
        this.common.playTweenAnimation(this.node, 0.2, { position: new Vec3(720, 0, 0) }, null, null, null, () => {
            this.node.removeFromParent();
            if (!Manager.isMainPage()) {
                emitCanvasEvent('PersonalCenter');
            }
        })
    }

    update(deltaTime: number) {
        this.orderList.getComponent(UITransform).height;
    }
}


