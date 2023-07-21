import { _decorator, Component, EditBox, EventTouch, find, log, Node, NodeEventType, Vec3 } from 'cc';
import { Common } from '../common/Common';
import Toast from '../pulic/Toast';
import { HttpHandle } from '../HttpHandle';
import LocalStorageManager from '../pulic/LocalStorageManager';
const { ccclass, property } = _decorator;

@ccclass('Register')
export class Register extends Component {

    protected returnButton: Node;
    protected registerButton: Node;
    protected common: Common;


    protected onLoad(): void {
        //获取返回按钮
        this.returnButton = find('Return', this.node);
        //获取注册按钮
        this.registerButton = find('BackGround/SignIn', this.node);
        this.common = Common.getInstance();

    }
    protected start(): void {
        //左上角返回
        this.returnButton.on(Node.EventType.TOUCH_END, this.returnPage, this);
        //注册
        this.registerButton.on(Node.EventType.TOUCH_END, this.register, this);
    }

    //返回
    private returnPage(event: EventTouch) {
        console.log('返回');
        this.common.playTweenAnimation(this.node, 0.2, { position: new Vec3(720, 0, 0) }, null, null, null, () => {
            this.node.removeFromParent();
            //加载Login页面            
            emitCanvasEvent('Login');
        })
    }

    //注册
    private register(event: EventTouch) {
        const Account = find('BackGround/AccountInput', this.node).getComponent(EditBox).string;
        const PassWord = find('BackGround/PassWordInput', this.node).getComponent(EditBox).string;
        const ReenterPassword = find('BackGround/ReenterPasswordInput', this.node).getComponent(EditBox).string;
        // 检查账号、密码和确认密码是否为空
        if (Account === '' || PassWord === '' || ReenterPassword === '') {
            Toast.show('Account, password, and confirmation password cannot be empty');
            return;
        }

        // 检查两次密码是否一致
        if (PassWord !== ReenterPassword) {
            Toast.show('Passwords are inconsistent, please re-enter');
            return;
        }

        HttpHandle.Instance.sendDebugReg(Account, PassWord, (isSuc: boolean) => {
            if (isSuc) {
                HttpHandle.Instance.sendDebugLogin(Account, PassWord, (isSuc: boolean) => {
                    emitCanvasEvent("eventUpdateHeadContent");
                    let info = LocalStorageManager.getInstance().getLocalAccountInfo();
                    info.isAutoLgin = true;
                    info.userName = Account;
                    info.passward = PassWord;
                    LocalStorageManager.getInstance().saveLocalAccountInfo(info);
                    this.node.removeFromParent();
                    if (!Manager.isMainPage()) {
                        emitCanvasEvent("PersonalCenter");
                    }
                })
            }
        })
    }

    protected update(deltaTime: number) {
    }
}
