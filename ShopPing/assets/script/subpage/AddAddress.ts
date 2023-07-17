import { _decorator, Component, EditBox, find, log, Node, NodeEventType, Vec3 } from 'cc';
import { Common } from '../common/Common';
const { ccclass, property } = _decorator;

@ccclass('AddAddress')
export class AddAddress extends Component {

    protected fullName: Node;
    protected streetAddress: Node;
    protected optional: Node;
    protected postalCode: Node;
    protected city: Node;
    protected provinceTerritory: Node;
    protected phoneNumber: Node;
    protected save: Node;
    protected returnButton: Node;
    protected common: any;


    protected onLoad(): void {
        this.common = Common.getInstance();
        //获取返回按钮
        this.returnButton = find('Return',this.node);
        //获取姓名
        this.fullName = find('Layout/FullName/EditBox',this.node);
        //获取街道地址
        this.streetAddress = find('Layout/StreetAddress/EditBox',this.node);
        //获取其它（可选）
        this.optional = find('Layout/AptSuiteOther/EditBox',this.node);
        //获取邮政编码
        this.postalCode = find('Layout/PostalCode/EditBox',this.node);
        //获取城市
        this.city = find('Layout/City/EditBox',this.node);
        //获取省份
        this.provinceTerritory = find('Layout/ProvinceTerritory/EditBox',this.node);
        //获取电话号码
        this.phoneNumber = find('Layout/PhoneNumber/EditBox',this.node);
        //获取保存按钮
        this.save = find('Save',this.node);
    }
    protected onEnable(): void {
        
    }
    protected start() {
        //注册保存按钮事件
        this.save.on(Node.EventType.TOUCH_END,this.saveTouch,this);
        //注册返回事件
        this.returnButton.on(Node.EventType.TOUCH_END,this.returnPage,this);
    }

    protected returnPage (TOUCH_END: NodeEventType, returnPage: any, arg2: this) {
        this.common.playTweenAnimation(this.node,0.2,{ position: new Vec3(720,0,0)},null,null,null,()=>{
            this.node.removeFromParent();
            find('Canvas').emit('Address');
        })
    }
    
    protected saveTouch (TOUCH_END: NodeEventType, saveTouch: any, arg2: this) {
          // 验证必填字段是否有值
        if (!this.fullName.getComponent(EditBox).string ||
            !this.streetAddress.getComponent(EditBox).string ||
            !this.postalCode.getComponent(EditBox).string ||
            !this.city.getComponent(EditBox).string ||
            !this.provinceTerritory.getComponent(EditBox).string ||
            !this.phoneNumber.getComponent(EditBox).string) {
            console.log('请填写所有必填字段');
            return;
        }

        // 获取可选字段的值
        var optionalValue = this.optional.getComponent(EditBox).string || '';

        // 保存各个字段的值
        var savedData = {
            fullName: this.fullName.getComponent(EditBox).string,
            streetAddress: this.streetAddress.getComponent(EditBox).string,
            optional: optionalValue,
            postalCode: this.postalCode.getComponent(EditBox).string,
            city: this.city.getComponent(EditBox).string,
            provinceTerritory: this.provinceTerritory.getComponent(EditBox).string,
            phoneNumber: this.phoneNumber.getComponent(EditBox).string
        };

        // 执行保存操作，例如将数据发送到服务器或保存到本地存储
        console.log('保存信息', savedData);
    }

    update(deltaTime: number) {
        
    }
}


