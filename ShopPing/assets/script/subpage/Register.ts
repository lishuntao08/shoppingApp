import { _decorator, Component, EditBox, find, log, Node, NodeEventType, Vec3 } from 'cc';
import { Common } from '../common/Common';
const { ccclass, property } = _decorator;

@ccclass('Register')
export class Register extends Component {

    protected returnButton: Node;
    protected registerButton: Node;
    protected common: Common;

    
    protected onLoad(): void {
        //获取返回按钮
        this.returnButton = find('Return',this.node);
        //获取注册按钮
        this.registerButton = find('BackGround/SignIn',this.node);
        this.common = Common.getInstance();

    }
    protected start():void {
        //左上角返回
        this.returnButton.on(Node.EventType.TOUCH_END,this.returnPage,this);
        //注册
        this.registerButton.on(Node.EventType.TOUCH_END,this.register,this);
    }
    
      //返回
    protected returnPage(TOUCH_END: NodeEventType, ReturnEnd: any) {
        console.log('返回');
        this.common.playTweenAnimation(this.node,0.2,{ position: new Vec3(720,0,0)},null,null,null,()=>{
            this.node.removeFromParent();
            //加载Login页面
            find('Canvas').emit('Login');
        })
    }

    //注册
    protected register(TOUCH_END: NodeEventType, ReturnEnd: any) {
        const Account = find('BackGround/AccountInput',this.node).getComponent(EditBox).string;
        const PassWord = find('BackGround/PassWordInput',this.node).getComponent(EditBox).string;
        const ReenterPassword = find('BackGround/ReenterPasswordInput',this.node).getComponent(EditBox).string;
        // 检查账号、密码和确认密码是否为空
        if (Account === '' || PassWord === '' || ReenterPassword === '') {
            log('账号、密码和确认密码不能为空');
            return;
        }

        // 检查两次密码是否一致
        if (PassWord !== ReenterPassword) {
            log('密码不一致，请重新输入');
            return;
        }

        // 检查账号是否已被注册
        if (this.checkAccountExists(Account)) {
            log('账号已被注册，请使用其他账号');
            return;
        }

            // 执行注册逻辑
            console.log('注册');

        }

    protected update(deltaTime: number) {
    }
    
    //检查账号是否被注册
    protected checkAccountExists(account: any) {
        return true;
    }
}
