// 食物数据库
const foodDatabase = {
    breakfast: [
        { name: '全麦面包配鸡蛋', description: '营养均衡的经典早餐，富含蛋白质和膳食纤维' },
        { name: '燕麦粥', description: '温暖舒适的燕麦粥，可添加水果和坚果增加风味' },
        { name: '豆浆油条', description: '传统中式早餐，豆浆富含植物蛋白' },
        { name: '牛奶谷物', description: '快捷方便的早餐，适合忙碌的早晨' },
        { name: '煎饼果子', description: '街头美食，口感丰富，饱腹感强' },
        { name: '包子+小米粥', description: '经典组合，多种馅料可选' },
        { name: '三明治', description: '可根据喜好搭配各种食材，营养全面' },
        { name: '馄饨', description: '皮薄馅大，汤汁鲜美' },
        { name: '蒸饺', description: '健康的蒸制食品，热量较低' },
        { name: '水果沙拉+酸奶', description: '清爽健康，适合夏天食用' }
    ],
    lunch: [
        { name: '宫保鸡丁盖饭', description: '经典川菜，鸡肉鲜嫩，花生香脆' },
        { name: '红烧肉+米饭', description: '肥而不腻的红烧肉，搭配白米饭绝佳' },
        { name: '鱼香肉丝面', description: '酸甜可口的鱼香肉丝，拌面非常美味' },
        { name: '番茄鸡蛋汤面', description: '简单美味，酸甜开胃' },
        { name: '牛肉拉面', description: '劲道的面条，浓郁的牛肉汤' },
        { name: '披萨', description: '多种口味可选，分享美味' },
        { name: '汉堡套餐', description: '快捷方便，适合忙碌的午餐时间' },
        { name: '咖喱饭', description: '香气浓郁，米饭好搭档' },
        { name: '寿司', description: '新鲜美味，营养均衡' },
        { name: '蔬菜炒饭', description: '清淡健康，适合素食者' }
    ],
    dinner: [
        { name: '清蒸鱼+青菜', description: '健康低脂，鱼肉鲜嫩，青菜爽口' },
        { name: '糖醋排骨', description: '酸甜可口，肉质酥烂' },
        { name: '麻婆豆腐', description: '麻辣鲜香，下饭神器' },
        { name: '烤鸡翅', description: '外焦里嫩，香气四溢' },
        { name: '火锅', description: '多人分享的美味，食材丰富' },
        { name: '炒菜心+白灼虾', description: '清淡鲜美，营养丰富' },
        { name: '意大利面', description: '多种酱料可选，口感丰富' },
        { name: '回锅肉', description: '经典川菜，肥而不腻' },
        { name: '砂锅粥', description: '温暖舒适，适合晚上食用' },
        { name: '烤蔬菜', description: '健康低脂，适合减肥人士' }
    ],
    snack: [
        { name: '水果拼盘', description: '新鲜水果，补充维生素' },
        { name: '坚果混合装', description: '富含健康脂肪，适量食用有益' },
        { name: '酸奶', description: '促进消化，富含益生菌' },
        { name: '饼干+牛奶', description: '简单的能量补充' },
        { name: '冰淇淋', description: '清凉解暑，满足味蕾' },
        { name: '薯片', description: '香脆可口，偶尔解馋' },
        { name: '巧克力', description: '快速补充能量，提升心情' },
        { name: '果冻', description: 'Q弹爽滑，口感有趣' },
        { name: '卤味', description: '咸香可口，适合追剧时食用' },
        { name: '蛋糕', description: '甜蜜美味，适合庆祝' }
    ]
};

// DOM元素
const mealBtns = document.querySelectorAll('.meal-btn');
const generateBtn = document.getElementById('generateBtn');
const saveBtn = document.getElementById('saveBtn');
const foodNameEl = document.getElementById('foodName');
const foodDescriptionEl = document.getElementById('foodDescription');
const historyListEl = document.getElementById('historyList');

// 状态管理
let currentMealType = 'breakfast';
let currentRecommendation = null;
let history = JSON.parse(localStorage.getItem('dietHistory')) || [];

// 初始化
function init() {
    renderHistory();
    bindEvents();
}

// 绑定事件
function bindEvents() {
    // 餐型切换
    mealBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            mealBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentMealType = btn.dataset.type;
            currentRecommendation = null;
            resetRecommendation();
        });
    });

    // 生成推荐
    generateBtn.addEventListener('click', generateRecommendation);

    // 保存到历史
    saveBtn.addEventListener('click', saveToHistory);
}

// 重置推荐显示
function resetRecommendation() {
    foodNameEl.textContent = '点击下方按钮获取推荐';
    foodDescriptionEl.textContent = '让我们为你随机推荐一道美味佳肴';
    saveBtn.disabled = true;
    saveBtn.style.opacity = '0.6';
    saveBtn.style.cursor = 'not-allowed';
}

// 生成随机推荐
function generateRecommendation() {
    const foods = foodDatabase[currentMealType];
    const randomIndex = Math.floor(Math.random() * foods.length);
    currentRecommendation = foods[randomIndex];
    
    // 显示推荐结果
    foodNameEl.textContent = currentRecommendation.name;
    foodDescriptionEl.textContent = currentRecommendation.description;
    
    // 激活保存按钮
    saveBtn.disabled = false;
    saveBtn.style.opacity = '1';
    saveBtn.style.cursor = 'pointer';
}

// 保存到历史记录
function saveToHistory() {
    if (!currentRecommendation) return;
    
    const historyItem = {
        id: Date.now(),
        mealType: currentMealType,
        foodName: currentRecommendation.name,
        foodDescription: currentRecommendation.description,
        timestamp: new Date().toLocaleString('zh-CN')
    };
    
    history.unshift(historyItem);
    
    // 限制历史记录数量
    if (history.length > 20) {
        history = history.slice(0, 20);
    }
    
    // 保存到localStorage
    localStorage.setItem('dietHistory', JSON.stringify(history));
    
    // 更新历史记录显示
    renderHistory();
    
    // 显示保存成功提示
    showSaveSuccess();
}

// 显示保存成功提示
function showSaveSuccess() {
    const originalText = saveBtn.textContent;
    saveBtn.textContent = '✅ 已保存';
    saveBtn.style.background = '#28a745';
    saveBtn.style.borderColor = '#28a745';
    
    setTimeout(() => {
        saveBtn.textContent = originalText;
        saveBtn.style.background = '';
        saveBtn.style.borderColor = '';
    }, 1500);
}

// 渲染历史记录
function renderHistory() {
    if (history.length === 0) {
        historyListEl.innerHTML = '<p class="empty-history">暂无历史记录</p>';
        return;
    }
    
    historyListEl.innerHTML = history.map(item => `
        <div class="history-item">
            <div class="history-food-info">
                <div class="history-food-name">${item.foodName}</div>
                <div class="history-meta">
                    <span class="history-meal-type">${getMealTypeName(item.mealType)}</span>
                    <span class="history-time">${item.timestamp}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// 获取餐型中文名称
function getMealTypeName(type) {
    const typeMap = {
        breakfast: '早餐',
        lunch: '午餐',
        dinner: '晚餐',
        snack: '加餐'
    };
    return typeMap[type] || type;
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);