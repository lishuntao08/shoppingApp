import { _decorator, Component, EventTouch, find, instantiate, Label, log, Node, NodeEventType, Vec3 } from 'cc';
import { Common } from '../common/Common';
import LocalStorageManager from '../pulic/LocalStorageManager';
import Toast from '../pulic/Toast';

const { ccclass, property } = _decorator;

@ccclass('Address')
export class Address extends Component {
    protected returnButton: any;
    protected common: any;
    protected addAddressButton: Node;
    protected addressList: Node;
    protected delAddress: Node;
    protected localStorage: LocalStorageManager;

    protected onLoad(): void {
        this.localStorage = LocalStorageManager.getInstance();
        this.common = Common.getInstance();
         //获取返回按钮
        this.returnButton = find('Return',this.node);
        //获取新增地址按钮
        this.addAddressButton = find('AddAddress',this.node);
        //获取选择地址列表
        this.addressList = find('Layout',this.node);
        //获取删除地址按钮
        // this.delAddress = find('Layout/GrayBackground',this.node);

    }

    protected onEnable(): void {
        this.showInformation();
    }
    protected showInformation() {
        let addressInfo = this.localStorage.getAddresses();
        for(let i = 0; i < addressInfo.length; i++) {
            let clonedNode;
            // 如果子节点数量足够，直接使用现有节点
            if (i < this.addressList.children.length) {
                clonedNode = this.addressList.children[i];
            } else {
                // 克隆节点
                clonedNode = instantiate(this.addressList.children[0]);
                // 设置克隆节点的位置和父节点
                clonedNode.parent = this.addressList;
            }
            Object.keys(addressInfo[i]).forEach(key => {
                let nodeKey = key === 'Adress' ? key : 'icon/' + key;
                let node = find(nodeKey, clonedNode);
                if(node && node.getComponent(Label)) {
                    node.getComponent(Label).string = addressInfo[i][key];
                }
            });
        }
        log(this.addressList)
    }
    protected onDisable(): void {
        // find('Canvas').off('AddAddressMesage');
        
    }
    
    protected start() {
        //注册返回事件
        this.returnButton.on(Node.EventType.TOUCH_END,this.returnPage,this);
        //注册新增地址按钮事件
        this.addAddressButton.on(Node.EventType.TOUCH_END,this.addAddressTouch,this);
        //注册删除地址事件
        // this.delAddress.on(Node.EventType.TOUCH_END,this.delAddressTouch,this);
        this.addressList.children.forEach(element => {
            element.on(Node.EventType.TOUCH_END,this.selectAddressTouch,this);
            element.getChildByName('Delete').on(Node.EventType.TOUCH_END,this.delAddressTouch,this);

        });

        // this.showInformation();

    }

    //删除地址
    protected delAddressTouch(event: EventTouch) {
        event.propagationStopped = true;
        event.target.parent.destroy();

        log('删除地址');
    }

    //选择地址
    protected selectAddressTouch (event: EventTouch) {
        log('选择地址');
    }
    
    protected addAddressTouch (event: EventTouch) {
        this.node.removeFromParent();
        find('Canvas').emit('AddAddress');
    }

    protected returnPage(event: EventTouch) {
        console.log('返回');        
        this.common.playTweenAnimation(this.node,0.2,{ position: new Vec3(720,0,0)},null,null,null,()=>{
            this.node.removeFromParent();
            find('Canvas').emit('OrderPayment');
        })
    }

    update(deltaTime: number) {
        
    }
}


