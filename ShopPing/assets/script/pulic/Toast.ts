import { _decorator, Component, Prefab, screen, UITransform, instantiate, tween, v3, Label, find } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Toast')
export default class Toast extends Component {
    @property(Prefab)
    toast: Prefab | null = null;

    public static show(txt: string) {
        find("Canvas").getComponent(Toast).sendMessage(txt);
    }

    // // LIFE-CYCLE CALLBACKS:
    protected onLoad() {
        let winSize = screen.windowSize;
        let winWeight = winSize.width;
        let winHeight = winSize.height;
        let trans = this.node.getComponent(UITransform);
        trans.width = winWeight;
        trans.height = winHeight;
    }

    protected start() {

    }

    private sendMessage(title, arg = 1, fun = null) {
        let winWeight = screen.windowSize.width;
        let winHeight = screen.windowSize.height;
        let t = instantiate(this.toast);
        t.parent = this.node;
        t.position = v3(0, 0, 0);// v3(winWeight / 2, winHeight / 2);
        t.scale = v3(0, 0);
        t.getChildByName("ConentLabel").getComponent(Label).string = title;
        arg = typeof (arg) == "number" ? arg : 1;
        tween(t)
            .delay(1.5 * (arg - 1))
            .to(0.3, { scale: v3(1, 1) })
            .delay(0.5)
            .call(() => {
                t.destroy();
                if (fun) {
                    fun();
                }
            })
            .start();
    }

    protected update(dt) {

    }
}

