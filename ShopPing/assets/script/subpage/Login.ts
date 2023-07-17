import { _decorator, Component, EditBox, find, log, Node, NodeEventType, } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Login')
export class Login extends Component {

    protected returnButton: Node;
    protected loginButton: Node;
    protected registerButton: Node;
    
    protected onLoad(): void {
        //获取返回按钮
        this.returnButton = find('Return',this.node);
        //获取注册按钮
        this.loginButton = find('BackGround/SignIn',this.node);
        //获取登录按钮
        this.registerButton = find('Login',this.node);

    }
    
    protected start():void {

        //左上角返回
        this.returnButton.on(Node.EventType.TOUCH_END,this.returnPage,this)
        //注册
        this.loginButton.on(Node.EventType.TOUCH_END,this.register,this)
        //登录按钮
        this.registerButton.on(Node.EventType.TOUCH_END,this.login,this)

    }
  
    //返回
    protected returnPage(TOUCH_END: NodeEventType, ReturnEnd: any) {
        console.log('返回');
    }

    //登录
    protected login(TOUCH_END: NodeEventType, ReturnEnd: any) {
        const account = find('BackGround/AccountInput',this.node).getComponent(EditBox).string;
        const passWord = find('BackGround/PassWordInput',this.node).getComponent(EditBox).string;

        if (account === "" || passWord === "") {
            // 账号或密码为空，显示弹窗提示
            log("请输入账号和密码");
        } else {
            // 进行登录逻辑
            if (account === "admin" && passWord === "123456") {
                log("登录成功");
            } else {
                log("账号或密码错误");
            }
        }

    }

    //注册
    protected register(TOUCH_END: NodeEventType, ReturnEnd: any) {
        //发送注册事件
        this.node.removeFromParent();
        find('Canvas').emit('Register')
    }

    protected update(deltaTime: number) {
        
    }
}


