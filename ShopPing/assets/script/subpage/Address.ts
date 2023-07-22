import { _decorator, Component, EventTouch, find, instantiate, Label, Layout, Node, NodeEventType, Prefab, Vec3 } from 'cc';
import { Common } from '../common/Common';
import LocalStorageManager from '../pulic/LocalStorageManager';
import Toast from '../pulic/Toast';
import UiManager from '../common/UiManager';
import { CocosTool } from '../pulic/CocosTool';
import { HttpHandle } from '../HttpHandle';
const { ccclass, property } = _decorator;

@ccclass('Address')
export class Address extends Component {
    protected returnButton: any;
    protected common: Common;
    protected addAddressButton: Node;
    protected addressList: Node;
    protected delAddress: Node;
    protected localStorage: LocalStorageManager;
    private addressInfo: Prefab;
    protected uiView: UiManager;


    protected onLoad(): void {

        this.localStorage = LocalStorageManager.getInstance();
        this.common = Common.getInstance();
        this.uiView = UiManager.getInstance();
        //获取返回按钮
        this.returnButton = find('Return', this.node);
        //获取新增地址按钮
        this.addAddressButton = find('AddAddress', this.node);
        //获取选择地址列表
        this.addressList = find('ScrollView/view/Layout', this.node);
        //获取删除地址按钮
        // this.delAddress = find('Layout/GrayBackground',this.node);

    }

    protected onEnable(): void {
        this.showInformation();
        this.addressList.children.forEach(element => {
            element.off(Node.EventType.TOUCH_END);
            element.on(Node.EventType.TOUCH_END, this.selectAddressTouch, this);

            element.getChildByName('Delete').off(Node.EventType.TOUCH_END);
            element.getChildByName('Delete').on(Node.EventType.TOUCH_END, this.delAddressTouch, this);
        });
    }
    // protected showInformation() {
    //     let addressInfo = this.localStorage.getAddresses();
    //     for(let i = 0; i < addressInfo.length; i++) {
    //         let clonedNode;
    //         // 如果子节点数量足够，直接使用现有节点
    //         if (i < this.addressList.children.length) {
    //             clonedNode = this.addressList.children[i];
    //         } else {
    //             // 克隆节点
    //             clonedNode = instantiate(this.addressList.children[0]);
    //             // 设置克隆节点的位置和父节点
    //             clonedNode.parent = this.addressList;
    //         }
    //         Object.keys(addressInfo[i]).forEach(key => {
    //             let nodeKey = key === 'Adress' ? key : 'icon/' + key;
    //             let node = find(nodeKey, clonedNode);
    //             if(node && node.getComponent(Label)) {
    //                 node.getComponent(Label).string = addressInfo[i][key];
    //             }
    //         });
    //     }
    //     log(this.addressList)
    // }

    // protected showInformation() {
    //     let addressInfo = this.localStorage.getAddresses();
    //     // 如果本地地址没有新增，则不进行再次添加和赋值
    //     if (addressInfo.length <= this.addressList.children.length || this.addressList.children.length === 0) {
    //         return;
    //     }
    //     for(let i = 0; i < addressInfo.length; i++) {
    //         // ...原有代码...
    //         let clonedNode;
    //         // 如果子节点数量足够，直接使用现有节点
    //         if (i < this.addressList.children.length) {
    //             clonedNode = this.addressList.children[i];
    //         } else {
    //             // 克隆节点
    //             clonedNode = instantiate(this.addressList.children[0]);
    //             // 设置克隆节点的位置和父节点
    //             clonedNode.parent = this.addressList;
    //         }
    //         Object.keys(addressInfo[i]).forEach(key => {
    //             let nodeKey = key === 'Adress' ? key : 'icon/' + key;
    //             let node = find(nodeKey, clonedNode);
    //             if(node && node.getComponent(Label)) {
    //                 node.getComponent(Label).string = addressInfo[i][key];
    //             }
    //         });
    //     }
    //     log(this.addressList)
    // }

    protected showInformation() {
        // 清除所有子节点
        this.addressList.removeAllChildren();
        let addressInfo = this.localStorage.getAddresses();
        let currentUserId = HttpHandle.Instance.UserData.id;        // 获取当前用户的id
        
        for (let i = 0; i < addressInfo.length; i++) {
            if(addressInfo[i].userId === currentUserId) {
                // 克隆预制体
                var originalPrefab = this.uiView.getPrefabFromPool('GrayBackground') as Node;
                var prefab = instantiate(originalPrefab);
                // 设置克隆预制体的位置和父节点
                prefab.parent = this.addressList;

                // 赋值
                Object.keys(addressInfo[i]).forEach(key => {
                    let nodeKey = key === 'Adress' ? key : 'icon/' + key;
                    let node = find(nodeKey, prefab);
                    if (node && node.getComponent(Label)) {
                        if (key == "Name") {
                            CocosTool.Instance.limitString(node.getComponent(Label), addressInfo[i][key], 128)
                        } else {
                            node.getComponent(Label).string = addressInfo[i][key];
                        }
                    }
                });
            }
        }
    }

    protected onDisable(): void {
        // find('Canvas').off('AddAddressMesage');

    }

    protected async start() {
        //注册返回事件
        this.returnButton.on(Node.EventType.TOUCH_END, this.returnPage, this);
        //注册新增地址按钮事件
        this.addAddressButton.on(Node.EventType.TOUCH_END, this.addAddressTouch, this);
        //注册删除地址事件
        // this.delAddress.on(Node.EventType.TOUCH_END,this.delAddressTouch,this);
        this.addressList.children.forEach(element => {
            element.on(Node.EventType.TOUCH_END, this.selectAddressTouch, this);
            element.getChildByName('Delete').on(Node.EventType.TOUCH_END, this.delAddressTouch, this);

        });
    }

    //删除地址
    protected delAddressTouch(event: EventTouch) {
        event.propagationStopped = true;
        let index = event.target.parent.getSiblingIndex();
        event.target.parent.destroy();
        this.localStorage.removeAddressByIndex(index);
    }

    //选择地址
    protected selectAddressTouch(event: EventTouch) {

        if (!Manager.isMainPage()) {
            return;
        }

        let addressData = this.localStorage.getAddressByIndex(event.target.getSiblingIndex());
        this.common.AdressInfoData = addressData;
        this.returnPage(null);
    }

    protected addAddressTouch(event: EventTouch) {
        this.common.playTweenAnimation(this.node, 0.2, { position: new Vec3(720, 0, 0) }, null, null, null, () => {
            this.node.removeFromParent();
            find('Canvas').emit('AddAddress');
        })
    }

    protected returnPage(event: EventTouch) {

        this.common.playTweenAnimation(this.node, 0.2, { position: new Vec3(720, 0, 0) }, null, null, null, () => {
            this.node.removeFromParent();
            if (Manager.isMainPage()) {
                emitCanvasEvent('OrderPayment');
            } else {
                emitCanvasEvent('PersonalCenter');
            }
        })
    }

    update(deltaTime: number) {
        let addressInfo = this.localStorage.getAddresses();
        if (addressInfo.length === 0) {
            this.common.AdressInfoData = {};
        }
    }
}


