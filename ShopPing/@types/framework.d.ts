
/**
 * @description 发事件 参考framework/extentions/extentions dispatch 方法
 * @param name 
 * @param args 
 */
declare function dispatch(name: string, ...args: any[]): void;
declare function emitCanvasEvent(name: string): void;
declare let Manager: import("../assets/script/subpage/Manager").Manager;


declare interface Date {
    /**
     * @description 格式当前时间 
     * @example 
     * y : 年
     * M ：月
     * d : 日
     * h : 时 
     * m : 分
     * s : 秒
     * q : 季度
     * S ：毫秒
     * let now = new Date();
     * let str = now.format("yyyy:MM:dd hh:mm:ss"); //2019:11:07 10:19:51
     * str = now.format("yyyy/MM/dd");//2019/11/07
     * str = now.format("hh:mm:ss");//10:19:51
     * str = now.format("yyyy/MM/dd hh:mm:ss.SS 第qq季度");//2022/07/21 23:32:23.75 第03季度
     * */
    format(format: string): string;
}


declare interface DateConstructor {
    /**
     * @description 返回当前时间的秒数
     * @example 
     * Date.timeNow()
     *  */
    timeNow(): number;
    /**
     * @description 返回格式化后的时间
     * @param format 
     * @param date 如果不传入，则为当前时间
     */
    format(format: string, date?: Date): string;
}

/**@description 服务器返回记录 */
declare interface serverRecord {
    order_num: string,
    amount: number,
    status: number,
    created_at: number
}

/**@description 服务器返回记录 */
declare interface svrLoginData {
    access_token: string,
    refresh_token: string,
    id: number,
    nick_name: string,
    avatar: string,
    balance: number,
    status: number,  //1-审核 2-开放
    upgrade: string,
    update: string,
    total_deposit: number,	//用户总充值数,可能为undefined
    total_withdraw: number,	//用户总提款数,可能为undefined
    regts: number,	//注册时间
    flag_user: number,  //用户状态，是否被禁用
    flag_account: number,
    is_newregister: number,	//是否新注册用户

    isDeposit: boolean,	//在本次登录中是否充值了,可能为undefined，这个数据是本地临时的，不是服务器给的
}

/**@description 服务器返回记录 */
declare interface tableConfigData {
    re: {
        options: [
            {
                chan: string, // Gcache支付
                status: number // 可用
            },
        ]
    },
    im: {
        cs_addr: string // 客服地址
    },
    event: {
        recharge: {
            google: number, // 谷歌上报100%
            facebook: number // 脸书上报50%
        }
    },
    ee: {
        cost: number, // 固定手续费用 5 PHP
        rate: number, // 固定手续费比率 10%
        min: number, // 单笔最低兑换额度
        max: number, // 单笔最高兑换额度
        options: [
            {
                chan: string, // Gcache支付
                status: number, // 可用
                txt: string,		//文本说明
            }
        ]
    },
    login: {
        options: {
            facebook: number // 禁止使用facebook登录 2为不可用
        }
    }
}
