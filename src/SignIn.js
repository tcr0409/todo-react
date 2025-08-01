import React, { useState } from 'react';

function SignIn() {
    // 使用 useState 来管理账号和密码的输入值
    const [username, setUsername] = useState('');
    const [pwd, setPwd] = useState('');

    // 定义处理登录点击事件的函数
    const handleLogin = () => {
        const isNum = /^\d+$/.test(username) && /^\d+$/.test(pwd);
        if (isNum) {
            alert("登录成功");
            window.open("https://www.baidu.com");
        } else {
            alert("账号或密码不是数字，请重新输入");
        }
    };

    return (
        <div>
            <form>
                <label>
                    账号:
                    {/* 使用 onChange 事件更新 username 状态 */}
                    <input 
                        id="name" 
                        type="text" 
                        placeholder="请输入账号" 
                        value={username} 
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </label>
                <br />
                <label>
                    密码:
                    {/* 使用 onChange 事件更新 pwd 状态 */}
                    <input 
                        id="pwd" 
                        type="password" 
                        placeholder="请输入密码" 
                        value={pwd} 
                        onChange={(e) => setPwd(e.target.value)}
                    />
                </label>
                <br />
                {/* 使用 onClick 事件绑定 handleLogin 函数 */}
                <button type="button" onClick={handleLogin}>登录</button>
            </form>
        </div>
    );
}

export default SignIn;