import { _decorator, Component, EditBox, EventTouch, find, log, Node, NodeEventType, } from 'cc';
import Toast from '../pulic/Toast';
import { HttpHandle } from '../HttpHandle';
import LocalStorageManager from '../pulic/LocalStorageManager';
import { Manager } from './Manager';
const { ccclass, property } = _decorator;

@ccclass('Login')
export class Login extends Component {

    protected returnButton: Node;
    protected loginButton: Node;
    protected registerButton: Node;

    protected onLoad(): void {
        //获取返回按钮
        this.returnButton = find('Return', this.node);
        //获取注册按钮
        this.loginButton = find('BackGround/SignIn', this.node);
        //获取登录按钮
        this.registerButton = find('Login', this.node);

        let info = LocalStorageManager.getInstance().getLocalAccountInfo();
        find('BackGround/AccountInput', this.node).getComponent(EditBox).string = info.userName;
        find('BackGround/PassWordInput', this.node).getComponent(EditBox).string = info.passward;
    }

    protected start(): void {

        //左上角返回
        this.returnButton.on(Node.EventType.TOUCH_END, this.returnPage, this)
        //注册
        this.loginButton.on(Node.EventType.TOUCH_END, this.register, this)
        //登录按钮
        this.registerButton.on(Node.EventType.TOUCH_END, this.login, this)

    }

    //返回
    private returnPage(event: EventTouch = null) {
        this.node.removeFromParent();
        if (!Manager.Instance.isMainPage()) {
            emitCanvasEvent("PersonalCenter");
        }
    }

    //登录
    private login(event: EventTouch) {
        const account = find('BackGround/AccountInput', this.node).getComponent(EditBox).string;
        const passWord = find('BackGround/PassWordInput', this.node).getComponent(EditBox).string;

        if (account === "" || passWord === "") {
            // 账号或密码为空，显示弹窗提示            
            Toast.show("Please enter the correct account password");
        } else {
            // 进行登录逻辑
            HttpHandle.Instance.sendDebugLogin(account, passWord, (isSucc: boolean) => {
                if (isSucc) {
                    emitCanvasEvent("eventUpdateHeadContent");
                    let info = LocalStorageManager.getInstance().getLocalAccountInfo();
                    info.isAutoLgin = true;
                    info.userName = account;
                    info.passward = passWord;
                    LocalStorageManager.getInstance().saveLocalAccountInfo(info);
                    this.returnPage();
                }
            });
        }

    }

    //注册
    private register(event: EventTouch) {
        //发送注册事件
        this.node.removeFromParent();
        emitCanvasEvent('Register');
    }
}


