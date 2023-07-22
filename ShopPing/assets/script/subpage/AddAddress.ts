import { _decorator, Component, EditBox, EventTouch, find, Node, NodeEventType, Prefab, Vec3 } from 'cc';
import { Common } from '../common/Common';
import LocalStorageManager from '../pulic/LocalStorageManager';
import Toast from '../pulic/Toast';
import { HttpHandle } from '../HttpHandle';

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
    protected localStorage: LocalStorageManager;


    protected onLoad(): void {
        this.localStorage = LocalStorageManager.getInstance();
        this.common = Common.getInstance();
        //获取返回按钮
        this.returnButton = find('Return', this.node);
        //获取姓名
        this.fullName = find('Layout/FullName/EditBox', this.node);

        //获取街道地址
        this.streetAddress = find('Layout/StreetAddress/EditBox', this.node);
        //获取其它（可选）
        this.optional = find('Layout/AptSuiteOther/EditBox', this.node);
        //获取邮政编码
        this.postalCode = find('Layout/PostalCode/EditBox', this.node);
        //获取城市
        this.city = find('Layout/City/EditBox', this.node);
        //获取省份
        this.provinceTerritory = find('Layout/ProvinceTerritory/EditBox', this.node);
        //获取电话号码
        this.phoneNumber = find('Layout/PhoneNumber/EditBox', this.node);
        //获取保存按钮
        this.save = find('Save', this.node);
    }
    protected onEnable(): void {
        this.fullName.getComponent(EditBox).string = "";
        this.streetAddress.getComponent(EditBox).string = "";
        this.optional.getComponent(EditBox).string = "";
        this.postalCode.getComponent(EditBox).string = "";
        this.city.getComponent(EditBox).string = "";
        this.provinceTerritory.getComponent(EditBox).string = "";
        this.phoneNumber.getComponent(EditBox).string = ""
    }
    protected start() {
        //注册保存按钮事件
        this.save.on(Node.EventType.TOUCH_END, this.saveTouch, this);
        //注册返回事件
        this.returnButton.on(Node.EventType.TOUCH_END, this.returnPage, this);

    }

    protected returnPage(event: EventTouch = null) {
        this.common.playTweenAnimation(this.node, 0.2, { position: new Vec3(720, 0, 0) }, null, null, null, () => {
            this.node.removeFromParent();
            emitCanvasEvent('Address');
        })
    }

    protected saveTouch(event: EventTouch) {
        // 验证必填字段是否有值
        if (!this.fullName.getComponent(EditBox).string ||
            !this.streetAddress.getComponent(EditBox).string ||
            !this.postalCode.getComponent(EditBox).string ||
            !this.city.getComponent(EditBox).string ||
            !this.provinceTerritory.getComponent(EditBox).string ||
            !this.phoneNumber.getComponent(EditBox).string) {
            Toast.show("Please fill in all required fields.");
            return;
        }

        // 获取可选字段的值
        var optionalValue = this.optional.getComponent(EditBox).string || '';

        // 保存各个字段的值
        var savedData = {
            userId:  HttpHandle.Instance.UserData.id,
            Name: this.fullName.getComponent(EditBox).string,
            Adress: this.streetAddress.getComponent(EditBox).string,
            optional: optionalValue,
            postalCode: this.postalCode.getComponent(EditBox).string,
            city: this.city.getComponent(EditBox).string,
            provinceTerritory: this.provinceTerritory.getComponent(EditBox).string,
            PhoneNumber: this.phoneNumber.getComponent(EditBox).string
        };
        //将地址信息存入本地
        this.localStorage.addAddress(savedData);
        this.returnPage();
    }
    update(deltaTime: number) {

    }
}


