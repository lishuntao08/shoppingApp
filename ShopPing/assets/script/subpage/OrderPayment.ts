import { _decorator, Component, EventTouch, find, Label, log, Node, NodeEventType, size, UITransform, Vec3 } from 'cc';
import { Common } from '../common/Common';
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

    protected onLoad(): void {
        this.common = Common.getInstance();
        //获取返回按钮
        this.returnButton = find('Return',this.node);
        //获取跳转地址按钮
        this.showAddress = find('GrayBackground/RightArrow',this.node);
        //获取选中按钮 (灰色)
        this.pitchOn = find('Pay/Select_P',this.node);
        //获取选中按钮 (亮色)
        this.pitchOnBright = find('Pay/Select',this.node);
        //获取跳转支付页面按钮
        this.submitOrder = find('foot/SubmitOrder',this.node);
        //获取姓名
        this.userName = find('GrayBackground/icon/Name',this.node);
        //获取地址节点
        this.addRess = find('GrayBackground/Address',this.node);
        //获取手机号类型
        this.numberType = find('GrayBackground/icon/NumberType',this.node);
        //获取手机号
        this.phoneNumber = find('GrayBackground/icon/Number',this.node);
        //获取商品图节点
        this.shopPicture = find('ProductDisplay/GrayBackground_3',this.node);
        //获取商品信息
        this.shopMessage = find('ProductDisplay/GrayBackground_4',this.node);

    }
    protected onEnable(): void {
        //展示页面信息
        this.showInformation();

    }

    protected onDisable() {
        find('Canvas').off('OrderPaymentMesage');
    }
    
    protected showInformation() {
        // log('展示页面信息，全局变量，或者事件监听');
        find('Canvas').on('OrderPaymentMesage',(e)=>{
            log(e,'监听到了',this.shopMessage);
            for (let nodeName in e) {
                if (nodeName !== 'sprites') {
                    let label = find(nodeName, this.shopMessage).getComponent(Label);
                    if (nodeName === 'Money') {
                        let quantity = e.Number; // 获取数量属性
                        let totalPrice = parseFloat(e[nodeName].substring(2)) * quantity;
                        label.string = '₱ ' + totalPrice.toFixed(2);
                    } else if (nodeName === 'Number') {
                        label.string = 'X' + e[nodeName].toString();
                    } else {
                        label.string = e[nodeName].toString();
                    }
                }
            }
        })

        if (Object.keys(this.common.AdressInfoData).length !== 0) {
            this.userName.getComponent(Label).string = this.common.AdressInfoData.Name;
            this.addRess.getComponent(Label).string = this.common.AdressInfoData.Adress;
            this.phoneNumber.getComponent(Label).string = this.common.AdressInfoData.PhoneNumber
        }
    }

    protected start() {
        //注册返回事件
        this.returnButton.on(Node.EventType.TOUCH_END,this.returnPage,this);
        //注册跳转地址事件
        this.showAddress.on(Node.EventType.TOUCH_END,this.addressPage,this);
        //注册选中事件
        this.pitchOn.on(Node.EventType.TOUCH_END,this.pitchOnTouch,this);
        //注册跳转支付页面的按钮
        this.submitOrder.on(Node.EventType.TOUCH_END,this.submitOrderTouch,this);

    }

    protected submitOrderTouch (event: EventTouch) {
        if(this.pitchOnBright.active){
            log('拉支付页面');
            // this.node.removeFromParent();
            // find('Canvas').emit('OrderPage');
        }else {
            log('请先选择支付方式');
        }
        
    }

    protected pitchOnTouch (event: EventTouch) {
        // this.pitchOn.active = false;
        this.pitchOnBright.active = !this.pitchOnBright.active;
        if(this.pitchOnBright.active){
            log(this.pitchOnBright.active,'选中')
        }

    }
    protected addressPage (event: EventTouch) {
        log('跳转地址页面');
        this.node.removeFromParent();
        find('Canvas').emit('Address');
    }

    protected returnPage(event: EventTouch) {
        console.log('返回'); 
        this.common.playTweenAnimation(this.node,0.2,{ position: new Vec3(720,0,0)},null,null,null,()=>{
            this.node.removeFromParent();
            find('Canvas').emit('CommodityParticulars');
        })
    }

    protected update(deltaTime: number) {
       
        this.common.truncateText(this.shopMessage.getChildByName('ProductName'),40)

    }
}


