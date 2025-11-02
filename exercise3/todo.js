const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

// 1. 添加任务函数
function addTask() {
    if (inputBox.value.trim() === '') {
        alert("任务内容不能为空！");
    } else {
        // 创建新的列表项 (li)
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);

        // 为列表项添加删除按钮 (×)
        let span = document.createElement("span");
        span.innerHTML = "\u00d7"; // Unicode 乘号 '×' 作为关闭/删除符号
        li.appendChild(span);
    }
    inputBox.value = ""; // 清空输入框
    saveData(); // 每次添加新任务后保存数据
}

// 2. 列表项的点击事件处理（完成/删除）
listContainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        // 如果点击的是任务文本，则切换 'checked' 状态
        e.target.classList.toggle("checked");
        saveData();
    }
    else if (e.target.tagName === "SPAN") {
        // 如果点击的是删除按钮 (span)，则删除其父元素 (li)
        e.target.parentElement.remove();
        saveData();
    }
}, false);

// 3. 将数据保存到 Local Storage
function saveData() {
    // Local Storage 只能存储字符串，所以我们存储整个 <ul> 的 HTML 内容
    localStorage.setItem("data", listContainer.innerHTML);
}

// 4. 从 Local Storage 加载数据
function showTask() {
    // 检查 Local Storage 中是否有保存的数据
    const savedData = localStorage.getItem("data");
    if (savedData) {
        listContainer.innerHTML = savedData;
    }
}

// 页面加载时调用，显示所有保存的任务
showTask();