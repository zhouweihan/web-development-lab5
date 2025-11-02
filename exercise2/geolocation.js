// 显示位置信息的成功回调函数
function showLocation(position) {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;

    document.getElementById("geolocation").innerHTML =
        `Latitude (纬度): ${latitude}<br>Longitude (经度): ${longitude}`;
}

// 错误处理回调函数
function showError(error) {
    let message = "";
    switch(error.code) {
        case error.PERMISSION_DENIED:
            message = "用户拒绝了请求地理位置的权限。";
            break;
        case error.POSITION_UNAVAILABLE:
            message = "位置信息不可用。";
            break;
        case error.TIMEOUT:
            message = "获取用户位置的请求超时。";
            break;
        case error.UNKNOWN_ERROR:
            message = "发生未知错误。";
            break;
    }
    document.getElementById("geolocation").innerHTML = `定位失败: ${message}`;
}

// 主函数：检查支持并请求位置
function getGeolocation() {
    const locationElement = document.getElementById("geolocation");

// 检查浏览器是否支持 Geolocation API
    if (navigator.geolocation) {
// 请求获取当前位置
        navigator.geolocation.getCurrentPosition(showLocation, showError);
        locationElement.innerHTML = "正在尝试获取您的位置...";
    } else {
// 浏览器不支持 Geolocation
        locationElement.innerHTML = "您的浏览器不支持 Geolocation API。";
    }
}