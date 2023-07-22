import { _decorator, Component, EventTouch, find, Label, Node, NodeEventType, size, Sprite, sys, UITransform, Vec3 } from 'cc';
import { Common } from '../common/Common';
import { HttpHandle } from '../HttpHandle';
import LocalStorageManager from '../pulic/LocalStorageManager';
import { CocosTool } from '../pulic/CocosTool';
import Toast from '../pulic/Toast';
const { ccclass, property } = _decorator;

@ccclass('OrderPayment')
export class OrderPayment extends Component {

    protected returnButton: any;
    protected common: Common;
    protected showAddress: Node;
    protected pitchOn: Node;
    protected pitchOnBright: Node;
    protected submitOrder: Node;
    protected addRess: Node;
    protected numberType: Node;
    protected phoneNumber: Node;
    protected userName: Node;
    protected shopPicture: Node;
    protected shopMessage: Node;
    private orderInfo: any = {};  // 新增属性

    protected onLoad(): void {
        this.common = Common.getInstance();
        //获取返回按钮
        this.returnButton = find('Return', this.node);
        //获取跳转地址按钮
        this.showAddress = find('GrayBackground/RightArrow', this.node);
        //获取选中按钮 (灰色)
        this.pitchOn = find('Pay/Select_P', this.node);
        //获取选中按钮 (亮色)
        this.pitchOnBright = find('Pay/Select', this.node);
        //获取跳转支付页面按钮
        this.submitOrder = find('foot/SubmitOrder', this.node);
        //获取姓名
        this.userName = find('GrayBackground/icon/Name', this.node);
        //获取地址节点
        this.addRess = find('GrayBackground/Address', this.node);
        //获取手机号类型
        this.numberType = find('GrayBackground/icon/NumberType', this.node);
        //获取手机号
        this.phoneNumber = find('GrayBackground/icon/Number', this.node);
        //获取商品图节点
        this.shopPicture = find('ProductDisplay/GrayBackground_3', this.node);
        //获取商品信息
        this.shopMessage = find('ProductDisplay/GrayBackground_4', this.node);

    }
    protected onEnable(): void {
        //展示页面信息
        this.showInformation();

    }

    protected onDisable() {
        find('Canvas').off('OrderPaymentMesage');
        // this.totalPrice = 0;
    }

    protected showInformation() {
        // log('展示页面信息，全局变量，或者事件监听');
        find('Canvas').on('OrderPaymentMesage', (e) => {
            for (let nodeName in e) {
                if (nodeName !== 'sprites' && nodeName !== 'shopType') {
                    let label = find(nodeName, this.shopMessage).getComponent(Label);
                    if (nodeName === 'Money') {
                        let quantity = e.Number; // 获取数量属性
                        let totalPrice = parseFloat(e[nodeName].substring(2)) * quantity;
                        label.string = e[nodeName];
                        find('foot/Sum',this.node).getComponent(Label).string = 'Total ₱ ' + totalPrice.toFixed(2);
                        this.orderInfo[nodeName] = totalPrice;  // 存入orderInfo
                    } else if (nodeName === 'Number') {
                        label.string = 'X' + e[nodeName].toString();
                        this.orderInfo[nodeName] = 'X' + e[nodeName];  // 存入orderInfo
                    } else {
                        label.string = e[nodeName].toString();
                        this.orderInfo[nodeName] = e[nodeName];  // 存入orderInfo
                    }
                }
            }
            this.shopPicture.getComponent(Sprite).spriteFrame = e.sprites[0];
            if (e.shopType !== 'type4' && e.shopType !== 'type5' && e.shopType !== 'type6') {
                // 处理shopType不等于type4、type5、type6的逻辑
                this.shopMessage.setScale(1.15, 1.3);
                // ...
            } else {
                this.shopMessage.setScale(1.18, 1);

            }
        })

        let addressInfo = LocalStorageManager.getInstance().getAddresses();
        let addressInfoFrame = find('GrayBackground', this.node);
        if (this.common.AdressInfoData && Object.keys(this.common.AdressInfoData).length !== 0) {
            addressInfoFrame.children.forEach(child => {
                child.active = child.name !== 'Hint';
            });
            this.userName.getComponent(Label).string = this.common.AdressInfoData.Name;
            this.addRess.getComponent(Label).string = this.common.AdressInfoData.Adress;
            this.phoneNumber.getComponent(Label).string = this.common.AdressInfoData.PhoneNumber;

        } else {
            if (!addressInfo || Object.keys(addressInfo).length === 0) {
                addressInfoFrame.children.forEach(child => {
                    child.active = child.name === 'Hint' || child.name === 'RightArrow';
                });
            } else {
                addressInfoFrame.children.forEach(child => {
                    child.active = child.name !== 'Hint';
                });
                this.userName.getComponent(Label).string = addressInfo[0].Name;
                this.addRess.getComponent(Label).string = addressInfo[0].Adress;
                this.phoneNumber.getComponent(Label).string = addressInfo[0].PhoneNumber;
            }
        }

    }

    protected start() {
        //注册返回事件
        this.returnButton.on(Node.EventType.TOUCH_END, this.returnPage, this);
        //注册跳转地址事件
        this.showAddress.on(Node.EventType.TOUCH_END, this.addressPage, this);
        //注册选中事件
        this.pitchOn.on(Node.EventType.TOUCH_END, this.pitchOnTouch, this);
        //注册跳转支付页面的按钮
        this.submitOrder.on(Node.EventType.TOUCH_END, this.submitOrderTouch, this);

    }

    protected submitOrderTouch(event: EventTouch) {
        let Hint = find('GrayBackground/Hint', this.node);
        if (this.pitchOnBright.active && !Hint.active) {
            // console.log('拉支付页面',this.orderInfo);
            // this.node.removeFromParent();
            //将订单信息存入本地
            // 存入orderInfo
            this.orderInfo['Name'] = this.userName.getComponent(Label).string;
            this.orderInfo['Address'] = this.addRess.getComponent(Label).string;
            this.orderInfo['PhoneNumber'] = this.phoneNumber.getComponent(Label).string;
            this.orderInfo['Id'] = this.common.CurGoodId;
            this.orderInfo['userId'] = HttpHandle.Instance.UserData.id;

            HttpHandle.Instance.userDeposit('200001', this.orderInfo.Money, (data, isUpdatePayType) => {                
                if (!isUpdatePayType) {
                    LocalStorageManager.getInstance().addOrder(this.orderInfo);
                    this.node.removeFromParent();
                    emitCanvasEvent("OrderPage");
                    this.scheduleOnce(() => { sys.openURL(data); }, 0.5);
                }
            });
        } else {
            // 其他逻辑
            Toast.show("Please select all necessary information");

        }

    }

    protected pitchOnTouch(event: EventTouch) {
        // this.pitchOn.active = false;
        this.pitchOnBright.active = !this.pitchOnBright.active;
      

    }
    protected addressPage(event: EventTouch) {
        this.common.playTweenAnimation(this.node, 0.2, { position: new Vec3(720, 0, 0) }, null, null, null, () => {
            this.node.removeFromParent();
            find('Canvas').emit('Address');
        })
    }

    protected returnPage(event: EventTouch) {
        this.common.playTweenAnimation(this.node, 0.2, { position: new Vec3(720, 0, 0) }, null, null, null, () => {
            this.node.removeFromParent();
            find('Canvas').emit('CommodityParticulars');
        })
    }

    protected update(deltaTime: number) {

        this.common.truncateText(this.shopMessage.getChildByName('ProductName'), 40);
        this.common.truncateText(this.userName, 4);

    }
}


