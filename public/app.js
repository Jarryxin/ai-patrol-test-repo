var undeclaredFrontendVariable = 'someValue';
document.getElementById('jsErrorBtn').addEventListener('click', () => {
    document.getElementById('status').innerText = 'JS 错误已触发';
    // 模拟一个未声明变量的 JS 运行时错误
    console.error(undeclaredFrontendVariable); 
});

document.getElementById('networkErrorBtn').addEventListener('click', async () => {
    document.getElementById('status').innerText = '网络错误已触发';
    try {
        // 模拟一个 500 状态码的网络请求错误
        const response = await fetch('/api/simulated-network-error');
        if (!response.ok) {
            console.error(`网络请求失败：${response.status} - ${response.statusText}`);
        }
    } catch (error) {
        console.error('网络请求捕获到异常:', error);
    }
});
