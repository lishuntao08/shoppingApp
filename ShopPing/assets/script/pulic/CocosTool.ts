import { _decorator, assetManager, Label, resources, safeMeasureText, SpriteFrame, UITransform } from 'cc';

export class CocosTool {

    private static m_instance: CocosTool = null;
    public static get Instance(): CocosTool {
        if (this.m_instance == null) {
            this.m_instance = new CocosTool();
        }
        return this.m_instance;
    }

    async asyncLoadSprites(url: string, isNetwork: boolean = false): Promise<SpriteFrame> {
        if (isNetwork) {
            let promise = new Promise<SpriteFrame>((resolve, reject) => {
                assetManager.loadRemote(url, SpriteFrame, (error: Error, resource: SpriteFrame) => {
                    if (error) {
                        console.log("load texture " + url + " faied, " + error.message);
                        resolve(null);
                    } else {
                        resolve(resource);
                    }
                });
            });
            return promise;
        } else {
            let promise = new Promise<SpriteFrame>((resolve, reject) => {
                url = url + "/spriteFrame";
                resources.load(url, SpriteFrame, (error: Error, resource: SpriteFrame) => {
                    if (error) {
                        console.log("load texture " + url + " faied, " + error.message);
                        resolve(null);
                    } else {
                        resolve(resource);
                    }
                });
            });
            return promise;
        }
    }


    /**
* @description 指定宽度显示字符串内容，如果超过指定宽度则显示为 xxx..的形式
* @param label 需要限制显示的Label组件
* @param content 显示内容
* @param width 限制显示宽度 默认为100px
* @param suffix 超出显示宽度时,后缀，默认为..
* @returns 
*/
    limitString(label: Label | null | undefined, content: string, width: number = 100, suffix = "...") {
        if (label) {
            //计算内容大小
            label.string = content;
            label.scheduleOnce(() => {
                let trans = label.getComponent(UITransform) as UITransform;
                let contentWidth = trans.width;
                if (contentWidth <= width) {
                    return;
                }
                //每一个字的宽度
                let singleWidth = contentWidth / content.length;
                let overWidth = contentWidth - width;
                let overCount = overWidth / singleWidth;
                overCount = Math.floor(overCount);
                let subString = content.substring(0, content.length - overCount) + suffix;
                if (label.assemblerData && label.assemblerData.context) {
                    let safeWidth = safeMeasureText(label.assemblerData.context, subString)
                    while (safeWidth > width) {
                        subString = subString.substring(0, subString.length - suffix.length - 1) + suffix;
                        safeWidth = safeMeasureText(label.assemblerData.context, subString)
                    }
                }
                label.string = subString;
            })
        }
    }

    public shuffle<T>(array: Array<T>) {
        array.sort(() => Math.random() - 0.5);
    }

}


Date.timeNow = function () {
    return Math.floor(Date.now() / 1000);
};
/**@description 返回当前时间格式化后的字符串 */


Date.format = function (format, date) {
    if (date) {
        return date.format(format);
    } else {
        let now = new Date();
        return now.format(format);
    }
};
