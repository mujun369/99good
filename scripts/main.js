// 字体大小控制功能
function changeFontSize(size) {
    document.body.style.fontSize = size + 'px';
    document.getElementById('font-size-value').textContent = size + 'px';
}

// 显示建议内容
function showAdvice(category) {
    const data = adviceData[category];
    if (!data) {
        alert('暂无相关建议');
        return;
    }

    let html = `
        <button class="back-button" onclick="showAllCategories()">← 返回</button>
        <div class="advice-content">
            <h2>${data.title}</h2>
            
            <h3>饮食建议</h3>
            <ul>
    `;

    data.diet.forEach(item => {
        html += `<li>${item}</li>`;
    });

    html += `
            </ul>
            
            <h3 class="food-category-title">推荐食物 (绿灯)</h3>
            <div class="food-list">
    `;

    data.greenLightFoods.forEach(food => {
        html += `
                <div class="food-item green-light">
                    <span class="food-icon">${food.icon}</span>
                    <span class="food-name">${food.name}</span>
                </div>
        `;
    });

    html += `
            </div>
            
            <h3 class="food-category-title">适量摄入 (黄灯)</h3>
            <div class="food-list">
    `;

    data.yellowLightFoods.forEach(food => {
        html += `
                <div class="food-item yellow-light">
                    <span class="food-icon">${food.icon}</span>
                    <span class="food-name">${food.name}</span>
                </div>
        `;
    });

    html += `
            </div>
            
            <h3 class="food-category-title">避免摄入 (红灯)</h3>
            <div class="food-list">
    `;

    data.redLightFoods.forEach(food => {
        html += `
                <div class="food-item red-light">
                    <span class="food-icon">${food.icon}</span>
                    <span class="food-name">${food.name}</span>
                </div>
        `;
    });

    html += `
            </div>
    `;

    // 添加图文食谱部分 - 修改为适用于所有有recipes数据的疾病类型
    if (data.recipes && data.recipes.length > 0) {
        html += `
            <h3 class="food-category-title">图文食谱</h3>
            <div class="recipe-list">
        `;
        
        data.recipes.forEach(recipe => {
            html += `
                <div class="recipe-item" onclick='showRecipeDetails(${JSON.stringify(recipe)})'>
                    <img src="${recipe.image}" alt="${recipe.name}" style="max-width: 50%; height: auto;">
                    <h4>${recipe.name}</h4>
                </div>
            `;
        });

        html += `
            </div>
        `;
    }

    html += `
            
            <h3>运动建议</h3>
            <ul>
    `;

    data.exercise.forEach(item => {
        html += `<li>${item}</li>`;
    });

    html += `
            </ul>
            
            <h3>生活建议</h3>
            <ul>
    `;

    data.lifestyle.forEach(item => {
        html += `<li>${item}</li>`;
    });

    html += `
            </ul>
            
        </div>
    `;

    document.getElementById('content-area').innerHTML = html;
    
    // 滚动到页面顶部，确保用户从标题开始阅读
    window.scrollTo(0, 0);
}

// 显示所有分类
function showAllCategories() {
    document.getElementById('content-area').innerHTML = `
        <!-- 默认显示所有分类 -->
        <section id="vascular" class="category">
            <h2>血管年轻</h2>
            <div class="sub-categories">
                <div class="sub-category">
                    <h3>动脉硬化</h3>
                    <button onclick="showAdvice('arteriosclerosis')">查看建议</button>
                </div>
                <div class="sub-category">
                    <h3>高血脂</h3>
                    <button onclick="showAdvice('hyperlipidemia')">查看建议</button>
                </div>
                <div class="sub-category">
                    <h3>高血压</h3>
                    <button onclick="showAdvice('hypertension')">查看建议</button>
                </div>
            </div>
        </section>

        <section id="liver" class="category">
            <h2>肝胆活力</h2>
            <div class="sub-categories">
                <div class="sub-category">
                    <h3>脂肪肝</h3>
                    <button onclick="showAdvice('fatty-liver')">查看建议</button>
                </div>
                <div class="sub-category">
                    <h3>胆囊炎</h3>
                    <button onclick="showAdvice('cholecystitis')">查看建议</button>
                </div>
                <div class="sub-category">
                    <h3>高血糖</h3>
                    <button onclick="showAdvice('hyperglycemia')">查看建议</button>
                </div>
            </div>
        </section>

        <section id="kidney" class="category">
            <h2>肾本稳固</h2>
            <div class="sub-categories">
                <div class="sub-category">
                    <h3>高尿酸</h3>
                    <button onclick="showAdvice('hyperuricemia')">查看建议</button>
                </div>
            </div>
        </section>

        <section id="digestive" class="category">
            <h2>肠胃和顺</h2>
            <div class="sub-categories">
                <div class="sub-category">
                    <h3>慢性胃炎</h3>
                    <button onclick="showAdvice('chronic-gastritis')">查看建议</button>
                </div>
                <div class="sub-category">
                    <h3>胃反酸</h3>
                    <button onclick="showAdvice('acid-reflux')">查看建议</button>
                </div>
              
            </div>
        </section>

        <section id="lung" class="category">
            <h2>肺气通畅</h2>
            <div class="sub-categories">
                <div class="sub-category">
                    <h3>慢性支气管炎</h3>
                    <button onclick="showAdvice('bronchitis')">查看建议</button>
                </div>
                <div class="sub-category">
                    <h3>肺结节</h3>
                    <button onclick="showAdvice('pulmonary-nodules')">查看建议</button>
                </div>
               
            </div>
        </section>

       
    `;
}

// 显示食谱详情
function showRecipeDetails(recipe) {
    const html = `
        <button class="back-button" onclick="showAllCategories()">← 返回</button>
        <div class="advice-content">
            <h2>${recipe.name}</h2>
            <div style="text-align: left; margin: 20px 0; margin-left: 2rem;">
                <img src="${recipe.image}" alt="${recipe.name}" style="max-width: 50%; height: auto; border-radius: 10px;">
            </div>
            
            <h3>食材</h3>
            <ul>
                ${recipe.ingredients.map(ingredient => `<li>${ingredient.icon} ${ingredient.name}</li>`).join('')}
            </ul>
            
            <h3>做法</h3>
            <ol>
                ${recipe.method.map(step => `<li>${step}</li>`).join('')}
            </ol>
            
            <h3>医学依据</h3>
            <p>${recipe.medicalBasis}</p>
        </div>
    `;
    document.getElementById('content-area').innerHTML = html;
    
    // 滚动到页面顶部，确保用户从标题开始阅读
    window.scrollTo(0, 0);
}

// 确保页面加载完成后显示所有分类
document.addEventListener('DOMContentLoaded', function() {
    // 清除缓存并强制重新加载
    console.log('正在清除缓存并重新加载页面...');
    
    // 强制刷新页面，确保获取最新版本的JavaScript文件
    if (navigator.userAgent.indexOf('Chrome') !== -1) {
        // Chrome浏览器使用Ctrl+F5强制刷新
        console.log('Chrome浏览器检测到，建议使用Ctrl+F5强制刷新');
    } else if (navigator.userAgent.indexOf('Firefox') !== -1) {
        // Firefox浏览器使用Ctrl+Shift+R强制刷新
        console.log('Firefox浏览器检测到，建议使用Ctrl+Shift+R强制刷新');
    } else {
        // 其他浏览器使用通用方法
        console.log('其他浏览器检测到，建议使用Ctrl+F5或Cmd+Shift+R强制刷新');
    }
    
    // 显示所有分类
    showAllCategories();
});

// 疾病食物分类数据
const adviceData = {
    // 血管年轻类别
    'arteriosclerosis': {
        title: '动脉硬化建议',
        diet: [
            '减少饱和脂肪摄入，避免动物内脏、肥肉等',
            '增加富含Omega-3脂肪酸的食物，如深海鱼类',
            '多吃富含维生素C的蔬果，如柑橘、猕猴桃',
            '适量摄入富含膳食纤维的食物，如燕麦、豆类'
        ],
        exercise: [
            '每天进行30分钟中等强度有氧运动，如快走、游泳',
            '避免剧烈运动，防止血压突然升高',
            '可进行太极拳等柔和运动'
        ],
        lifestyle: [
            '戒烟限酒，避免二手烟',
            '保持情绪稳定，避免过度紧张和焦虑',
            '定期监测血压和血脂水平'
        ],
        greenLightFoods: [
            { name: '深海鱼', icon: '🐟' },
            { name: '燕麦', icon: '🌾' },
            { name: '豆类', icon: '🌱' },
            { name: '绿叶蔬菜', icon: '🥬' },
            { name: '坚果', icon: '🥜' },
            { name: '橄榄油', icon: '🫒' },
            { name: '蓝莓', icon: '🫐' },
            { name: '西兰花', icon: '🥦' },
            { name: '牛油果', icon: '🥑' },
            { name: '洋葱', icon: '🧅' },
            { name: '菌菇', icon: '🍄' }
        ],
        yellowLightFoods: [
            { name: '瘦肉', icon: '🥩' },
            { name: '鸡蛋', icon: '🥚' },
            { name: '脱脂牛奶', icon: '🥛' },
            { name: '全谷物', icon: '🌾' },
            { name: '红薯', icon: '🍠' },
            { name: '绿茶', icon: '🍵' },
            { name: '酸奶', icon: '🥛' },
            { name: '玉米', icon: '🌽' },
            { name: '苹果', icon: '🍎' },
            { name: '胡萝卜', icon: '🥕' }
        ],
        redLightFoods: [
            { name: '动物内脏', icon: '🍖' },
            { name: '肥肉', icon: '🥓' },
            { name: '油炸食品', icon: '🍟' },
            { name: '加工肉类', icon: '🌭' },
            { name: '黄油', icon: '🧈' },
            { name: '奶酪', icon: '🧀' },
            { name: '椰子油', icon: '🥥' },
            { name: '糕点', icon: '🧁' },
            { name: '胆固醇', icon: '🍳' },
            { name: '奶油', icon: '🥛' }
        ],
        recipes: [
            {
                name: '烤三文鱼配蔬菜',
                image: '食谱图片/动脉硬化/1.jpeg',
                ingredients: [
                    { name: '三文鱼', icon: '🐟' },
                    { name: '西兰花', icon: '🥦' },
                    { name: '胡萝卜', icon: '🥕' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '柠檬', icon: '🍋' },
                    { name: '黑胡椒', icon: '🌶️' }
                ],
                method: [
                    '将三文鱼用柠檬汁、橄榄油和黑胡椒腌制15分钟',
                    '西兰花和胡萝卜切块，用橄榄油拌匀',
                    '将三文鱼和蔬菜放在烤盘上',
                    '以200°C烤制20分钟即可'
                ],
                medicalBasis: '三文鱼富含Omega-3脂肪酸，有助于降低血脂和预防动脉硬化。[美国心脏协会]'
            },
            {
                name: '燕麦蓝莓粥',
                image: '食谱图片/动脉硬化/2.jpeg',
                ingredients: [
                    { name: '燕麦', icon: '🌾' },
                    { name: '蓝莓', icon: '🫐' },
                    { name: '牛奶', icon: '🥛' },
                    { name: '蜂蜜', icon: '🍯' }
                ],
                method: [
                    '将燕麦和牛奶放入锅中煮沸',
                    '转小火煮10分钟至燕麦软烂',
                    '加入蓝莓和蜂蜜继续煮2分钟',
                    '稍凉后即可食用'
                ],
                medicalBasis: '燕麦富含可溶性纤维，有助于降低胆固醇；蓝莓富含抗氧化剂，保护血管。[美国心脏协会]'
            },
            {
                name: '豆腐炒时蔬',
                image: '食谱图片/动脉硬化/3.jpeg',
                ingredients: [
                    { name: '豆腐', icon: '⬜' },
                    { name: '菠菜', icon: '🥬' },
                    { name: '香菇', icon: '🍄' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '大蒜', icon: '🧄' }
                ],
                method: [
                    '豆腐切块，菠菜洗净，香菇切片',
                    '热锅加入橄榄油，爆香大蒜',
                    '先炒香菇，再加入豆腐翻炒',
                    '最后加入菠菜炒软，调味即可'
                ],
                medicalBasis: '豆腐提供植物蛋白，香菇富含膳食纤维，有助于降低胆固醇。[美国心脏协会]'
            },
            {
                name: '坚果酸奶杯',
                image: '食谱图片/动脉硬化/4.jpeg',
                ingredients: [
                    { name: '无糖酸奶', icon: '🥛' },
                    { name: '核桃', icon: '🥜' },
                    { name: '杏仁', icon: '🥜' },
                    { name: '蓝莓', icon: '🫐' },
                    { name: '燕麦片', icon: '🌾' }
                ],
                method: [
                    '将无糖酸奶倒入杯中',
                    '加入切碎的核桃和杏仁',
                    '撒上蓝莓和燕麦片',
                    '搅拌均匀即可食用'
                ],
                medicalBasis: '坚果富含不饱和脂肪酸，有助于心血管健康；酸奶提供益生菌。[美国心脏协会]'
            },
            {
                name: '牛油果沙拉',
                image: '食谱图片/动脉硬化/5.jpeg',
                ingredients: [
                    { name: '牛油果', icon: '🥑' },
                    { name: '生菜', icon: '🥬' },
                    { name: '番茄', icon: '🍅' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '柠檬汁', icon: '🍋' }
                ],
                method: [
                    '牛油果切块，番茄切块，生菜撕成片',
                    '将所有食材放入大碗中',
                    '淋上橄榄油和柠檬汁',
                    '轻轻拌匀即可'
                ],
                medicalBasis: '牛油果富含单不饱和脂肪酸，有助于降低坏胆固醇。[美国心脏协会]'
            },
            {
                name: '蒸蛋配绿叶蔬菜',
                image: '食谱图片/动脉硬化/6.jpeg',
                ingredients: [
                    { name: '鸡蛋', icon: '🥚' },
                    { name: '菠菜', icon: '🥬' },
                    { name: '橄榄油', icon: '🫒' }
                ],
                method: [
                    '鸡蛋打散，加1.5倍温水搅匀',
                    '过筛去泡沫，盖上保鲜膜',
                    '蒸锅上汽后蒸10分钟',
                    '菠菜用橄榄油炒熟作为配菜'
                ],
                medicalBasis: '鸡蛋提供优质蛋白，绿叶蔬菜富含叶酸和维生素，有益心血管健康。[美国心脏协会]'
            },
            {
                name: '红薯燕麦饼',
                image: '食谱图片/动脉硬化/7.jpeg',
                ingredients: [
                    { name: '红薯', icon: '🍠' },
                    { name: '燕麦片', icon: '🌾' },
                    { name: '鸡蛋', icon: '🥚' },
                    { name: '牛奶', icon: '🥛' }
                ],
                method: [
                    '红薯蒸熟压成泥',
                    '加入燕麦片、鸡蛋和牛奶拌匀',
                    '平底锅刷少量油，小火煎成小饼',
                    '两面金黄即可'
                ],
                medicalBasis: '红薯富含膳食纤维和β-胡萝卜素，有助于心血管健康。[美国心脏协会]'
            },
            {
                name: '西兰花炒虾仁',
                image: '食谱图片/动脉硬化/8.jpeg',
                ingredients: [
                    { name: '虾仁', icon: '🦐' },
                    { name: '西兰花', icon: '🥦' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '大蒜', icon: '🧄' }
                ],
                method: [
                    '虾仁去壳去线，西兰花切小朵',
                    '西兰花焯水备用',
                    '热锅加橄榄油，爆香大蒜',
                    '先炒虾仁至变色，再加入西兰花翻炒',
                    '调味后即可出锅'
                ],
                medicalBasis: '虾仁提供优质蛋白且脂肪含量低，西兰花富含维生素C和膳食纤维。[美国心脏协会]'
            },
            {
                name: '绿茶豆腐汤',
                image: '食谱图片/动脉硬化/9.jpeg',
                ingredients: [
                    { name: '嫩豆腐', icon: '⬜' },
                    { name: '绿茶', icon: '🍵' },
                    { name: '香菇', icon: '🍄' },
                    { name: '海带', icon: '🌿' }
                ],
                method: [
                    '香菇切片，海带泡发切段',
                    '锅中加水，放入绿茶包煮2分钟',
                    '加入香菇和海带煮5分钟',
                    '最后加入豆腐再煮3分钟',
                    '调味即可'
                ],
                medicalBasis: '绿茶富含抗氧化剂，豆腐提供植物蛋白，海带富含碘和膳食纤维。[美国心脏协会]'
            },
            {
                name: '地中海风味烤蔬菜',
                image: '食谱图片/动脉硬化/10.jpeg',
                ingredients: [
                    { name: '茄子', icon: '🍆' },
                    { name: '彩椒', icon: '🫑' },
                    { name: '洋葱', icon: '🧅' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '迷迭香', icon: '🌿' },
                    { name: '大蒜', icon: '🧄' }
                ],
                method: [
                    '将茄子、彩椒和洋葱切块',
                    '加入橄榄油、迷迭香和大蒜拌匀',
                    '放入烤箱以200°C烤制25分钟',
                    '烤好后撒上少量海盐即可'
                ],
                medicalBasis: '地中海饮食模式富含抗氧化物质，有助于心血管健康。[美国心脏协会]'
            },
            {
                name: '藜麦蔬菜沙拉',
                image: '食谱图片/动脉硬化/11.jpeg',
                ingredients: [
                    { name: '藜麦', icon: '🌾' },
                    { name: '黄瓜', icon: '🥒' },
                    { name: '樱桃番茄', icon: '🍅' },
                    { name: '柠檬汁', icon: '🍋' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '薄荷叶', icon: '🌿' }
                ],
                method: [
                    '藜麦煮熟后放凉',
                    '黄瓜和樱桃番茄切丁',
                    '将所有食材混合，加入柠檬汁、橄榄油和薄荷叶调味',
                    '拌匀后即可食用'
                ],
                medicalBasis: '藜麦是完整的植物蛋白来源，搭配蔬菜提供丰富的纤维和维生素。[美国心脏协会]'
            },
            {
                name: '柑橘蜂蜜茶',
                image: '食谱图片/动脉硬化/12.jpeg',
                ingredients: [
                    { name: '橙子', icon: '🍊' },
                    { name: '柠檬', icon: '🍋' },
                    { name: '蜂蜜', icon: '🍯' },
                    { name: '生姜', icon: '🌶️' },
                    { name: '温水', icon: '💧' }
                ],
                method: [
                    '将橙子和柠檬切片',
                    '生姜切丝',
                    '将所有材料放入杯中，加入温水',
                    '浸泡5分钟后即可饮用'
                ],
                medicalBasis: '柑橘类水果富含维生素C和类黄酮，有助于血管健康。[美国心脏协会]'
            }
        ]
    },
    'hyperlipidemia': {
        title: '高血脂建议',
        diet: [
            '限制胆固醇摄入，每日不超过300mg',
            '减少油腻食物，选择蒸、煮、炖等烹饪方式',
            '增加富含不饱和脂肪酸的食物，如深海鱼类、坚果',
            '多吃富含植物固醇的食物，如豆类、谷物'
        ],
        exercise: [
            '每周至少150分钟中等强度有氧运动',
            '可进行快走、游泳、骑自行车等运动',
            '运动强度以微微出汗为宜'
        ],
        lifestyle: [
            '控制体重，避免肥胖',
            '规律作息，保证充足睡眠',
            '定期检查血脂水平'
        ],
        greenLightFoods: [
            { name: '深海鱼', icon: '🐟' },
            { name: '燕麦', icon: '🌾' },
            { name: '豆类', icon: '🌱' },
            { name: '坚果', icon: '🥜' },
            { name: '橄榄油', icon: '🫒' },
            { name: '牛油果', icon: '🥑' },
            { name: '绿叶蔬菜', icon: '🥬' },
            { name: '苹果', icon: '🍎' },
            { name: '大蒜', icon: '🧄' },
            { name: '绿茶', icon: '🍵' },
            { name: '菌菇', icon: '🍄' }
        ],
        yellowLightFoods: [
            { name: '瘦肉', icon: '🥩' },
            { name: '鸡蛋', icon: '🥚' },
            { name: '脱脂乳制品', icon: '🥛' },
            { name: '全谷物', icon: '🌾' },
            { name: '红薯', icon: '🍠' },
            { name: '酸奶', icon: '🥛' },
            { name: '玉米', icon: '🌽' },
            { name: '柑橘类水果', icon: '🍊' },
            { name: '猕猴桃', icon: '🥝' },
            { name: '荞麦', icon: '🌾' }
        ],
        redLightFoods: [
            { name: '油炸食品', icon: '🍟' },
            { name: '加工肉类', icon: '🌭' },
            { name: '全脂乳制品', icon: '🥛' },
            { name: '糕点甜品', icon: '🍰' },
            { name: '椰子油', icon: '🥥' },
            { name: '棕榈油', icon: '🌴' },
            { name: '黄油', icon: '🧈' },
            { name: '蛋黄酱', icon: '🥚' },
            { name: '快餐食品', icon: '🍔' },
            { name: '含糖饮料', icon: '🥤' }
        ],
        recipes: [
            {
                name: '清蒸鲭鱼配柠檬',
                image: '食谱图片/高血脂/1.jpeg',
                ingredients: [
                    { name: '鲭鱼', icon: '🐟' },
                    { name: '柠檬', icon: '🍋' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '黑胡椒', icon: '🌶️' },
                    { name: '迷迭香', icon: '🌿' }
                ],
                method: [
                    '将鲭鱼清洗干净，在鱼身两侧划几刀',
                    '用柠檬汁、橄榄油、黑胡椒和迷迭香腌制20分钟',
                    '将腌制好的鲭鱼放入蒸锅',
                    '大火蒸8-10分钟至鱼肉熟透',
                    '出锅后可再淋上少许柠檬汁'
                ],
                medicalBasis: '鲭鱼富含Omega-3脂肪酸，有助于降低甘油三酯和胆固醇水平。[美国心脏协会]'
            },
            {
                name: '燕麦坚果早餐杯',
                image: '食谱图片/高血脂/2.jpeg',
                ingredients: [
                    { name: '燕麦片', icon: '🌾' },
                    { name: '无糖酸奶', icon: '🥛' },
                    { name: '杏仁', icon: '🥜' },
                    { name: '核桃', icon: '🥜' },
                    { name: '蓝莓', icon: '🫐' },
                    { name: '蜂蜜', icon: '🍯' }
                ],
                method: [
                    '将燕麦片和无糖酸奶混合',
                    '加入切碎的杏仁和核桃',
                    '撒上蓝莓',
                    '淋上少量蜂蜜调味',
                    '放入冰箱冷藏30分钟即可食用'
                ],
                medicalBasis: '燕麦富含可溶性纤维，坚果提供不饱和脂肪酸，有助于改善血脂水平。[美国心脏协会]'
            },
            {
                name: '黑豆蔬菜沙拉',
                image: '食谱图片/高血脂/3.jpeg',
                ingredients: [
                    { name: '黑豆', icon: '🌱' },
                    { name: '西红柿', icon: '🍅' },
                    { name: '黄瓜', icon: '🥒' },
                    { name: '红洋葱', icon: '🧅' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '柠檬汁', icon: '🍋' }
                ],
                method: [
                    '将黑豆提前浸泡并煮熟',
                    '西红柿、黄瓜切丁，红洋葱切丝',
                    '将所有食材放入大碗中',
                    '加入橄榄油和柠檬汁拌匀',
                    '调味后即可食用'
                ],
                medicalBasis: '黑豆富含植物蛋白和纤维，有助于降低胆固醇。[美国心脏协会]'
            },
            {
                name: '绿茶坚果酸奶',
                image: '食谱图片/高血脂/4.jpeg',
                ingredients: [
                    { name: '无糖酸奶', icon: '🥛' },
                    { name: '绿茶粉', icon: '🍵' },
                    { name: '杏仁', icon: '🥜' },
                    { name: '核桃', icon: '🥜' },
                    { name: '蜂蜜', icon: '🍯' }
                ],
                method: [
                    '将无糖酸奶和绿茶粉混合',
                    '加入切碎的杏仁和核桃',
                    '淋上少量蜂蜜调味',
                    '搅拌均匀即可食用'
                ],
                medicalBasis: '绿茶富含抗氧化剂，坚果提供健康脂肪，有助于心血管健康。[美国心脏协会]'
            },
            {
                name: '蒜蓉炒菠菜',
                image: '食谱图片/高血脂/5.jpeg',
                ingredients: [
                    { name: '菠菜', icon: '🥬' },
                    { name: '大蒜', icon: '🧄' },
                    { name: '橄榄油', icon: '🫒' }
                ],
                method: [
                    '菠菜洗净，大蒜切末',
                    '热锅加入橄榄油，爆香蒜末',
                    '加入菠菜快速翻炒至变软',
                    '调味后即可出锅'
                ],
                medicalBasis: '菠菜富含叶酸和抗氧化剂，有助于心血管健康。[美国心脏协会]'
            },
            {
                name: '橄榄油拌西兰花',
                image: '食谱图片/高血脂/6.jpeg',
                ingredients: [
                    { name: '西兰花', icon: '🥦' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '柠檬汁', icon: '🍋' },
                    { name: '黑胡椒', icon: '🌶️' }
                ],
                method: [
                    '西兰花洗净切小朵，焯水备用',
                    '将焯好的西兰花放入碗中',
                    '加入橄榄油、柠檬汁和黑胡椒拌匀',
                    '调味后即可食用'
                ],
                medicalBasis: '西兰花富含维生素K和纤维，橄榄油提供单不饱和脂肪酸。[美国心脏协会]'
            },
            {
                name: '红薯藜麦碗',
                image: '食谱图片/高血脂/7.jpeg',
                ingredients: [
                    { name: '红薯', icon: '🍠' },
                    { name: '藜麦', icon: '🌾' },
                    { name: '菠菜', icon: '🥬' },
                    { name: '橄榄油', icon: '🫒' }
                ],
                method: [
                    '红薯切块蒸熟',
                    '藜麦煮熟备用',
                    '菠菜焯水',
                    '将所有食材放入碗中，淋上橄榄油拌匀',
                    '调味后即可食用'
                ],
                medicalBasis: '红薯和藜麦都是复合碳水化合物，富含纤维，有助于稳定血糖和血脂。[美国心脏协会]'
            },
            {
                name: '海带菌菇豆腐汤',
                image: '食谱图片/高血脂/8.jpeg',
                ingredients: [
                    { name: '嫩豆腐', icon: '⬜' },
                    { name: '海带', icon: '🌿' },
                    { name: '混合菌菇', icon: '🍄' },
                    { name: '金针菇', icon: '🍄' },
                    { name: '杏鲍菇', icon: '🍄' },
                    { name: '香菇', icon: '🍄' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '大蒜', icon: '🧄' },
                    { name: '生姜', icon: '🌶️' }
                ],
                method: [
                    '豆腐切块，各种菌菇洗净切好',
                    '海带提前泡发，洗净切段',
                    '热锅加入橄榄油，爆香蒜末和生姜',
                    '加入菌菇翻炒至软',
                    '加入适量水和海带煮开',
                    '放入豆腐煮5-8分钟',
                    '调味后即可'
                ],
                medicalBasis: '豆腐提供植物蛋白，海带富含碘和膳食纤维，菌菇类食物富含膳食纤维和多种活性成分，有助于调节血脂。[美国心脏协会]'
            },
            
            // 新增的3个食疗菜谱
            {
                name: '燕麦山楂饮',
                image: '食谱图片/高血脂/9.jpeg',
                ingredients: [
                    { name: '燕麦片', icon: '🌾' },
                    { name: '山楂', icon: '🔴' },
                    { name: '苹果', icon: '🍎' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '山楂和苹果洗净，山楂去核切片，苹果切块',
                    '将所有材料放入锅中，加水煮沸',
                    '转小火煮20分钟',
                    '过滤后饮用，可加少量蜂蜜调味'
                ],
                medicalBasis: '山楂有助于降低血脂和血压，燕麦富含可溶性纤维，苹果提供果胶，都有助于调节血脂。[美国心脏协会]'
            },
            {
                name: '蒸蛋配牛油果',
                image: '食谱图片/高血脂/10.jpeg',
                ingredients: [
                    { name: '鸡蛋', icon: '🥚' },
                    { name: '牛油果', icon: '🥑' },
                    { name: '柠檬汁', icon: '🍋' },
                    { name: '黑胡椒', icon: '🌶️' }
                ],
                method: [
                    '鸡蛋打散，加1.5倍的水，过滤去泡沫',
                    '放入蒸锅，大火蒸8-10分钟至凝固',
                    '牛油果去皮去核，用叉子压成泥',
                    '加入柠檬汁和黑胡椒调味',
                    '蒸蛋和牛油果泥一起食用'
                ],
                medicalBasis: '鸡蛋提供优质蛋白，牛油果富含单不饱和脂肪酸，有助于改善血脂状况。[美国心脏协会]'
            },
            {
                name: '山药薏仁青菜粥',
                image: '食谱图片/高血脂/11.jpeg',
                ingredients: [
                    { name: '山药', icon: '蓣' },
                    { name: '薏仁', icon: '🌾' },
                    { name: '大米', icon: '🍚' },
                    { name: '青菜', icon: '🥬' },
                    { name: '枸杞', icon: '杞' }
                ],
                method: [
                    '山药去皮切块，薏仁提前浸泡2小时',
                    '大米洗净，与薏仁一同放入锅中',
                    '加水煮沸后转小火煮30分钟',
                    '加入山药块继续煮20分钟至软烂',
                    '青菜洗净切碎，在粥快煮好时加入',
                    '最后加入枸杞，稍煮几分钟即可'
                ],
                medicalBasis: '山药几乎不含脂肪，其黏蛋白能预防心血管系统的脂肪沉积；薏仁含有丰富的水溶性纤维，可以降低血脂和血糖；青菜富含维生素和纤维素，有助于心血管健康。[美国心脏协会]'
            },
            {
                name: '燕麦豆类沙拉',
                image: '食谱图片/高血脂/12.jpeg',
                ingredients: [
                    { name: '燕麦', icon: '🌾' },
                    { name: '鹰嘴豆', icon: '🌱' },
                    { name: '黑豆', icon: '🌱' },
                    { name: '黄瓜', icon: '🥒' },
                    { name: '樱桃番茄', icon: '🍅' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '柠檬汁', icon: '🍋' }
                ],
                method: [
                    '将燕麦煮熟，鹰嘴豆和黑豆提前浸泡并煮熟',
                    '黄瓜切丁，樱桃番茄对半切开',
                    '将所有食材放入大碗中',
                    '加入橄榄油和柠檬汁拌匀',
                    '调味后即可食用'
                ],
                medicalBasis: '燕麦富含β-葡聚糖可降低胆固醇，豆类提供植物蛋白和纤维，有助于调节血脂水平。[美国心脏协会]'
            }
        ]
    },
    'hypertension': {
        title: '高血压建议',
        diet: [
            '严格控制钠盐摄入，每日食盐不超过6克',
            '增加富含钾的食物，如香蕉、土豆、豆类',
            '限制高脂肪、高胆固醇食物',
            '多吃新鲜蔬菜和水果'
        ],
        recipes: [
            {
                name: '香蕉燕麦粥',
                image: '食谱图片/高血压/1.jpeg',
                ingredients: [
                    { name: '香蕉', icon: '🍌' },
                    { name: '燕麦', icon: '🌾' },
                    { name: '低脂牛奶', icon: '🥛' },
                    { name: '坚果', icon: '🥜' }
                ],
                method: [
                    '燕麦洗净，加入低脂牛奶煮沸',
                    '转小火煮10分钟至燕麦软烂',
                    '香蕉切片加入粥中',
                    '撒上少量坚果即可食用'
                ],
                medicalBasis: '香蕉富含钾，有助于平衡体内钠含量，燕麦富含膳食纤维，有助于控制血压。[美国心脏协会]'
            },
            {
                name: '清蒸深海鱼',
                image: '食谱图片/高血压/2.jpeg',
                ingredients: [
                    { name: '深海鱼', icon: '🐟' },
                    { name: '柠檬', icon: '🍋' },
                    { name: '大蒜', icon: '🧄' },
                    { name: '迷迭香', icon: '🌿' }
                ],
                method: [
                    '深海鱼清洗干净，在鱼身两侧划几刀',
                    '用柠檬汁、蒜末和迷迭香腌制20分钟',
                    '将腌制好的鱼放入蒸锅',
                    '大火蒸8-10分钟至鱼肉熟透'
                ],
                medicalBasis: '深海鱼富含Omega-3脂肪酸，有助于降低血压和减少心血管疾病风险。[美国心脏协会]'
            },
            {
                name: '菠菜豆腐汤',
                image: '食谱图片/高血压/3.jpeg',
                ingredients: [
                    { name: '菠菜', icon: '🥬' },
                    { name: '嫩豆腐', icon: '⬜' },
                    { name: '蘑菇', icon: '🍄' },
                    { name: '橄榄油', icon: '🫒' }
                ],
                method: [
                    '菠菜洗净，豆腐切块，蘑菇切片',
                    '热锅加入少量橄榄油，爆香蘑菇',
                    '加入适量水煮开，放入豆腐',
                    '最后加入菠菜煮熟，调味即可'
                ],
                medicalBasis: '菠菜富含镁和钾，豆腐提供植物蛋白，蘑菇含有多种营养素，有助于调节血压。[美国心脏协会]'
            },
            {
                name: '红薯坚果沙拉',
                image: '食谱图片/高血压/4.jpeg',
                ingredients: [
                    { name: '红薯', icon: '🍠' },
                    { name: '坚果', icon: '🥜' },
                    { name: '绿叶蔬菜', icon: '🥬' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '柠檬汁', icon: '🍋' }
                ],
                method: [
                    '红薯切块蒸熟，绿叶蔬菜洗净',
                    '将所有食材放入大碗中',
                    '加入橄榄油和柠檬汁拌匀',
                    '撒上坚果即可'
                ],
                medicalBasis: '红薯富含钾和膳食纤维，坚果提供不饱和脂肪酸，有助于心血管健康。[美国心脏协会]'
            },
            {
                name: '猕猴桃酸奶杯',
                image: '食谱图片/高血压/5.jpeg',
                ingredients: [
                    { name: '猕猴桃', icon: '🥝' },
                    { name: '无糖酸奶', icon: '🥛' },
                    { name: '燕麦片', icon: '🌾' }
                ],
                method: [
                    '猕猴桃去皮切块',
                    '将无糖酸奶倒入杯中',
                    '加入猕猴桃和燕麦片',
                    '搅拌均匀即可食用'
                ],
                medicalBasis: '猕猴桃富含维生素C和钾，酸奶提供益生菌，有助于心血管健康。[美国心脏协会]'
            },
            {
                name: '菌菇豆腐煲',
                image: '食谱图片/高血压/6.jpeg',
                ingredients: [
                    { name: '混合菌菇', icon: '🍄' },
                    { name: '嫩豆腐', icon: '⬜' },
                    { name: '胡萝卜', icon: '🥕' },
                    { name: '生姜', icon: '🌶️' }
                ],
                method: [
                    '菌菇洗净切好，豆腐切块，胡萝卜切片',
                    '将所有食材放入砂锅中',
                    '加入适量水，放入姜片',
                    '小火慢炖20分钟，调味即可'
                ],
                medicalBasis: '菌菇富含钾和膳食纤维，豆腐提供植物蛋白，有助于调节血压。[美国心脏协会]'
            },
            {
                name: '橙子蜂蜜茶',
                image: '食谱图片/高血压/7.jpeg',
                ingredients: [
                    { name: '橙子', icon: '🍊' },
                    { name: '蜂蜜', icon: '🍯' },
                    { name: '温水', icon: '💧' }
                ],
                method: [
                    '橙子切片',
                    '将橙子片放入杯中，加入温水',
                    '浸泡5分钟后加入少量蜂蜜调味',
                    '搅拌均匀即可饮用'
                ],
                medicalBasis: '橙子富含维生素C和钾，有助于血管健康和血压控制。[美国心脏协会]'
            },
            {
                name: '蒸蛋配绿叶蔬菜',
                image: '食谱图片/高血压/8.jpeg',
                ingredients: [
                    { name: '鸡蛋', icon: '🥚' },
                    { name: '绿叶蔬菜', icon: '🥬' },
                    { name: '橄榄油', icon: '🫒' }
                ],
                method: [
                    '鸡蛋打散，加1.5倍的水，过滤去泡沫',
                    '放入蒸锅，大火蒸8-10分钟至凝固',
                    '绿叶蔬菜用橄榄油炒熟',
                    '蒸蛋和炒蔬菜一起食用'
                ],
                medicalBasis: '鸡蛋提供优质蛋白，绿叶蔬菜富含镁和钾，有助于心血管健康。[美国心脏协会]'
            },
            {
                name: '石榴蓝莓饮',
                image: '食谱图片/高血压/9.jpeg',
                ingredients: [
                    { name: '石榴', icon: '🍈' },
                    { name: '蓝莓', icon: '🫐' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '石榴去皮取籽，蓝莓洗净',
                    '将所有食材放入搅拌机中',
                    '加入适量水搅拌均匀',
                    '过滤后即可饮用'
                ],
                medicalBasis: '石榴和蓝莓富含抗氧化剂，有助于保护血管和降低血压。[美国心脏协会]'
            },
            {
                name: '大蒜蒸茄子',
                image: '食谱图片/高血压/10.jpeg',
                ingredients: [
                    { name: '茄子', icon: '🍆' },
                    { name: '大蒜', icon: '🧄' },
                    { name: '橄榄油', icon: '🫒' }
                ],
                method: [
                    '茄子切条，大蒜切末',
                    '将茄子放入蒸锅蒸10分钟至软烂',
                    '热锅加入少量橄榄油，爆香蒜末',
                    '将蒜末淋在蒸好的茄子上即可'
                ],
                medicalBasis: '茄子富含钾和膳食纤维，大蒜有助于降低血压，橄榄油提供健康脂肪。[美国心脏协会]'
            },
            {
                name: '玉米蔬菜汤',
                image: '食谱图片/高血压/11.jpeg',
                ingredients: [
                    { name: '玉米', icon: '🌽' },
                    { name: '胡萝卜', icon: '🥕' },
                    { name: '西兰花', icon: '🥦' },
                    { name: '洋葱', icon: '🧅' }
                ],
                method: [
                    '玉米切粒，胡萝卜切丁，西兰花切小朵，洋葱切丝',
                    '将所有食材放入锅中',
                    '加入适量水煮开',
                    '转小火煮15分钟，调味即可'
                ],
                medicalBasis: '玉米、胡萝卜和西兰花富含钾和膳食纤维，有助于调节血压。[美国心脏协会]'
            },
            {
                name: '土豆酸奶泥',
                image: '食谱图片/高血压/12.jpeg',
                ingredients: [
                    { name: '土豆', icon: '🥔' },
                    { name: '无糖酸奶', icon: '🥛' },
                    { name: '香菜', icon: '🌿' }
                ],
                method: [
                    '土豆去皮切块蒸熟',
                    '用勺子压成泥',
                    '加入无糖酸奶拌匀',
                    '撒上香菜即可'
                ],
                medicalBasis: '土豆富含钾，有助于平衡体内钠含量，酸奶提供益生菌，有助于心血管健康。[美国心脏协会]'
            }
        ],
        exercise: [
            '进行低中等强度有氧运动',
            '如散步、慢跑、太极拳等',
            '避免竞技性运动和力量训练',
            '运动时注意监测心率和血压'
        ],
        lifestyle: [
            '保持情绪平和，避免激动和紧张',
            '规律作息，保证充足睡眠',
            '定期测量血压并记录',
            '遵医嘱服药，不可随意停药'
        ],
        greenLightFoods: [
            { name: '绿叶蔬菜', icon: '🥬' },
            { name: '香蕉', icon: '🍌' },
            { name: '深海鱼', icon: '🐟' },
            { name: '燕麦', icon: '🌾' },
            { name: '豆类', icon: '🌱' },
            { name: '坚果', icon: '🥜' },
            { name: '红薯', icon: '🍠' },
            { name: '猕猴桃', icon: '🥝' },
            { name: '石榴', icon: '🍈' },
            { name: '大蒜', icon: '🧄' },
            { name: '菌菇', icon: '🍄' }
        ],
        yellowLightFoods: [
            { name: '瘦肉', icon: '🥩' },
            { name: '鸡蛋', icon: '🥚' },
            { name: '脱脂乳制品', icon: '🥛' },
            { name: '全谷物', icon: '🌾' },
            { name: '酸奶', icon: '🥛' },
            { name: '苹果', icon: '🍎' },
            { name: '橙子', icon: '🍊' },
            { name: '胡萝卜', icon: '🥕' },
            { name: '玉米', icon: '🌽' },
            { name: '豆腐', icon: '⬜' }
        ],
        redLightFoods: [
            { name: '加工肉类', icon: '🌭' },
            { name: '罐头食品', icon: '🥫' },
            { name: '快餐食品', icon: '🍔' },
            { name: '腌制食品', icon: '🥒' },
            { name: '咸菜', icon: '🥒' },
            { name: '酱料调料', icon: '🍶' },
            { name: '薯片', icon: '🥔' },
            { name: '奶酪', icon: '🧀' },
            { name: '黄油', icon: '🧈' },
            { name: '含钠调味品', icon: '🧂' }
        ]
    },
    // 肝胆活力类别
    'fatty-liver': {
        title: '脂肪肝建议',
        diet: [
            '控制总热量摄入，减少油腻食物',
            '增加优质蛋白质摄入，如鱼类、豆制品',
            '多吃新鲜蔬菜，特别是绿叶蔬菜',
            '限制糖分摄入，避免含糖饮料'
        ],
        recipes: [
            {
                name: '清蒸鲈鱼',
                image: '食谱图片/脂肪肝/1.jpeg',
                ingredients: [
                    { name: '鲈鱼', icon: '🐟' },
                    { name: '姜丝', icon: '🌶️' },
                    { name: '葱段', icon: '🌿' },
                    { name: '料酒', icon: '🍶' },
                    { name: '酱油', icon: '🍶' }
                ],
                method: [
                    '鲈鱼洗净，去鳞去内脏，两面划几刀',
                    '姜丝和葱段铺在鱼身上，淋上料酒',
                    '水开后放入蒸锅，大火蒸10分钟',
                    '出锅后淋上酱油即可'
                ],
                medicalBasis: '鲈鱼富含优质蛋白质，有助于肝脏修复，清蒸方式减少油脂摄入。[中国居民膳食指南]'
            },
            {
                name: '西兰花炒鸡胸肉',
                image: '食谱图片/脂肪肝/2.jpeg',
                ingredients: [
                    { name: '西兰花', icon: '🥦' },
                    { name: '鸡胸肉', icon: '🥩' },
                    { name: '蒜末', icon: '🧄' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '西兰花切小朵，焯水备用',
                    '鸡胸肉切丁，用少量盐腌制10分钟',
                    '热锅加入橄榄油，爆香蒜末，加入鸡胸肉翻炒至变色',
                    '加入西兰花翻炒均匀，调味即可'
                ],
                medicalBasis: '鸡胸肉是低脂高蛋白食材，西兰花富含维生素和纤维，橄榄油提供健康脂肪。[脂肪肝防治指南]'
            },
            {
                name: '燕麦蓝莓粥',
                image: '食谱图片/脂肪肝/3.jpeg',
                ingredients: [
                    { name: '燕麦', icon: '🌾' },
                    { name: '蓝莓', icon: '🫐' },
                    { name: '水', icon: '💧' },
                    { name: '蜂蜜', icon: '🍯' }
                ],
                method: [
                    '燕麦加水煮沸，转小火煮15分钟',
                    '加入蓝莓继续煮2分钟',
                    '稍凉后加入适量蜂蜜调味即可'
                ],
                medicalBasis: '燕麦富含可溶性纤维，有助于降低胆固醇，蓝莓富含抗氧化剂保护肝细胞。[美国心脏协会]'
            },
            {
                name: '凉拌黄瓜木耳',
                image: '食谱图片/脂肪肝/4.jpeg',
                ingredients: [
                    { name: '黄瓜', icon: '🥒' },
                    { name: '黑木耳', icon: '🍄' },
                    { name: '蒜末', icon: '🧄' },
                    { name: '醋', icon: '🍶' },
                    { name: '香油', icon: '🫒' }
                ],
                method: [
                    '黄瓜切片，黑木耳泡发后焯水捞出沥干',
                    '将黄瓜和木耳混合',
                    '加入蒜末、醋、香油拌匀即可'
                ],
                medicalBasis: '黄瓜和木耳均为低热量高纤维食物，有助于控制体重和降低血脂。[中国居民膳食指南]'
            },
            {
                name: '番茄豆腐汤',
                image: '食谱图片/脂肪肝/5.jpeg',
                ingredients: [
                    { name: '番茄', icon: '🍅' },
                    { name: '嫩豆腐', icon: '⬜' },
                    { name: '葱花', icon: '🌿' },
                    { name: '盐', icon: '🧂' },
                    { name: '香油', icon: '🫒' }
                ],
                method: [
                    '番茄切块，豆腐切块',
                    '锅中加水煮沸，放入番茄煮至软烂',
                    '加入豆腐煮5分钟',
                    '加入盐、葱花、香油调味即可'
                ],
                medicalBasis: '番茄富含维生素C和番茄红素，豆腐提供植物蛋白，汤品低脂易消化。[脂肪肝防治指南]'
            },
            {
                name: '蒸蛋配绿叶蔬菜',
                image: '食谱图片/脂肪肝/6.jpeg',
                ingredients: [
                    { name: '鸡蛋', icon: '🥚' },
                    { name: '绿叶蔬菜', icon: '🥬' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '鸡蛋打散，加1.5倍温水搅匀，过筛去泡沫',
                    '盖上保鲜膜，蒸锅上汽后蒸10分钟',
                    '绿叶蔬菜用少量橄榄油炒熟，加盐调味',
                    '蒸蛋和炒蔬菜一起食用'
                ],
                medicalBasis: '鸡蛋提供优质蛋白，绿叶蔬菜富含叶酸和维生素，蒸制方式减少油脂摄入。[中国居民膳食指南]'
            },
            {
                name: '蒸南瓜',
                image: '食谱图片/脂肪肝/7.jpeg',
                ingredients: [
                    { name: '南瓜', icon: '🎃' },
                    { name: '蜂蜜', icon: '🍯' }
                ],
                method: [
                    '南瓜去皮切块，放入蒸锅',
                    '大火蒸15分钟至软烂',
                    '取出后淋上少量蜂蜜即可'
                ],
                medicalBasis: '南瓜富含β-胡萝卜素和膳食纤维，有助于肝脏修复，蒸制方式保留营养。[脂肪肝防治指南]'
            },
            {
                name: '清炒菠菜',
                image: '食谱图片/脂肪肝/8.jpeg',
                ingredients: [
                    { name: '菠菜', icon: '🥬' },
                    { name: '蒜末', icon: '🧄' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '菠菜洗净，焯水后捞出沥干',
                    '热锅加入少量橄榄油，爆香蒜末',
                    '加入菠菜快速翻炒均匀，加盐调味即可'
                ],
                medicalBasis: '菠菜富含叶酸和铁元素，焯水可去除草酸，橄榄油提供健康脂肪。[脂肪肝防治指南]'
            },
            
            {
                name: '苹果胡萝卜汁',
                image: '食谱图片/脂肪肝/9.jpeg',
                ingredients: [
                    { name: '苹果', icon: '🍎' },
                    { name: '胡萝卜', icon: '🥕' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '苹果和胡萝卜洗净切块',
                    '放入榨汁机中，加入适量水',
                    '榨汁后过滤即可饮用'
                ],
                medicalBasis: '苹果和胡萝卜富含维生素和抗氧化物质，有助于肝脏解毒功能。[脂肪肝防治指南]'
            },
            {
                name: '红枣枸杞粥',
                image: '食谱图片/脂肪肝/10.jpeg',
                ingredients: [
                    { name: '红枣', icon: '🍒' },
                    { name: '枸杞', icon: '枸杞' },
                    { name: '大米', icon: '🍚' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '红枣去核，枸杞洗净，大米淘洗干净',
                    '所有材料放入锅中，加水煮沸',
                    '转小火煮30分钟至粘稠即可'
                ],
                medicalBasis: '红枣和枸杞具有补气养血的作用，有助于肝脏修复，粥品易消化吸收。[中国居民膳食指南]'
            },
            {
                name: '芹菜炒香菇',
                image: '食谱图片/脂肪肝/11.jpeg',
                ingredients: [
                    { name: '芹菜', icon: '🥬' },
                    { name: '香菇', icon: '🍄' },
                    { name: '蒜末', icon: '🧄' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '盐', icon: '🧂' },
                    { name: '酱油', icon: '🍶' }
                ],
                method: [
                    '芹菜洗净切段，香菇切片',
                    '热锅加入橄榄油，爆香蒜末',
                    '加入香菇翻炒至软，再加入芹菜翻炒',
                    '加入盐和少量酱油调味，炒匀即可'
                ],
                medicalBasis: '芹菜富含纤维素，香菇含有多种氨基酸和维生素，有助于清肝热、调气血。[脂肪肝防治指南]'
            },
            {
                name: '蘑菇烧豆腐',
                image: '食谱图片/脂肪肝/12.jpeg',
                ingredients: [
                    { name: '嫩豆腐', icon: '⬜' },
                    { name: '鲜蘑菇', icon: '🍄' },
                    { name: '蒜末', icon: '🧄' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '盐', icon: '🧂' },
                    { name: '酱油', icon: '🍶' }
                ],
                method: [
                    '豆腐切块，蘑菇切片',
                    '热锅加入橄榄油，爆香蒜末',
                    '加入蘑菇翻炒至软，加入适量清水',
                    '放入豆腐块，小火炖煮15分钟',
                    '加入盐和酱油调味即可'
                ],
                medicalBasis: '豆腐提供植物蛋白，蘑菇富含多糖类物质，有助于补益脾胃，化痰理气。[中国居民膳食指南]'
            }
        ],
        exercise: [
            '每周至少150分钟中等强度运动',
            '有氧运动结合适量力量训练',
            '以减重为目标，但避免过快减重'
        ],
        lifestyle: [
            '戒酒或限制饮酒',
            '规律作息，避免熬夜',
            '定期体检，监测肝功能'
        ],
        greenLightFoods: [
            { name: '绿叶蔬菜', icon: '🥬' },
            { name: '深海鱼', icon: '🐟' },
            { name: '燕麦', icon: '🌾' },
            { name: '坚果', icon: '🥜' },
            { name: '橄榄油', icon: '🫒' },
            { name: '蓝莓', icon: '🫐' },
            { name: '西兰花', icon: '🥦' },
            { name: '绿茶', icon: '🍵' },
            { name: '鳄梨', icon: '🥑' },
            { name: '大蒜', icon: '🧄' },
            { name: '菌菇', icon: '🍄' }
        ],
        yellowLightFoods: [
            { name: '瘦肉', icon: '🥩' },
            { name: '鸡蛋', icon: '🥚' },
            { name: '豆腐', icon: '⬜' },
            { name: '全谷物', icon: '🌾' },
            { name: '酸奶', icon: '🥛' },
            { name: '红薯', icon: '🍠' },
            { name: '苹果', icon: '🍎' },
            { name: '胡萝卜', icon: '🥕' },
            { name: '猕猴桃', icon: '🥝' },
            { name: '荞麦', icon: '🌾' }
        ],
        redLightFoods: [
            { name: '酒精', icon: '🍺' },
            { name: '精制糖', icon: '🍬' },
            { name: '糕点甜品', icon: '🍰' },
            { name: '含糖饮料', icon: '🥤' },
            { name: '油炸食品', icon: '🍟' },
            { name: '加工食品', icon: '🥫' },
            { name: '白面包', icon: '🍞' },
            { name: '白米饭', icon: '🍚' },
            { name: '冰淇淋', icon: '🍦' },
            { name: '薯条', icon: '🍟' }
        ]
    },
    'cholecystitis': {
        title: '胆囊炎建议',
        diet: [
            '严格控制脂肪摄入，特别是动物脂肪',
            '少量多餐，避免暴饮暴食',
            '多吃高纤维食物，如蔬菜、水果',
            '避免刺激性食物'
        ],
        recipes: [
            {
                name: '清蒸鲈鱼',
                image: '食谱图片/胆囊炎/1.jpeg',
                ingredients: [
                    { name: '鲈鱼', icon: '🐟' },
                    { name: '姜丝', icon: '🌶️' },
                    { name: '葱段', icon: '🌿' },
                    { name: '料酒', icon: '🍶' },
                    { name: '酱油', icon: '🍶' }
                ],
                method: [
                    '鲈鱼洗净，去鳞去内脏，两面划几刀',
                    '姜丝和葱段铺在鱼身上，淋上料酒',
                    '水开后放入蒸锅，大火蒸10分钟',
                    '出锅后淋上酱油即可'
                ],
                medicalBasis: '鲈鱼富含优质蛋白质，脂肪含量低，清蒸方式减少油脂摄入。[中国居民膳食指南]'
            },
            {
                name: '冬瓜虾米汤',
                image: '食谱图片/胆囊炎/2.jpeg',
                ingredients: [
                    { name: '冬瓜', icon: '🍈' },
                    { name: '虾米', icon: '🦐' },
                    { name: '葱花', icon: '🌿' },
                    { name: '盐', icon: '🧂' },
                    { name: '香油', icon: '🫒' }
                ],
                method: [
                    '冬瓜去皮切片',
                    '锅中加水，放入冬瓜和虾米煮至冬瓜透明',
                    '加入盐调味，撒上葱花和香油即可'
                ],
                medicalBasis: '冬瓜有利尿消肿作用，虾米提供优质蛋白，脂肪含量极低。[中国居民膳食指南]'
            },
            {
                name: '蒸蛋清羹',
                image: '食谱图片/胆囊炎/3.jpeg',
                ingredients: [
                    { name: '鸡蛋清', icon: '🥚' },
                    { name: '温水', icon: '💧' },
                    { name: '盐', icon: '🧂' },
                    { name: '香油', icon: '🫒' }
                ],
                method: [
                    '鸡蛋清加1.5倍温水搅匀，过筛去泡沫',
                    '盖上保鲜膜，蒸锅上汽后蒸10分钟',
                    '出锅后加盐调味，淋上香油即可'
                ],
                medicalBasis: '蛋清提供优质蛋白，脂肪含量低，蒸制方式健康。[胆囊炎饮食指南]'
            },
            {
                name: '清炒西兰花',
                image: '食谱图片/胆囊炎/4.jpeg',
                ingredients: [
                    { name: '西兰花', icon: '🥦' },
                    { name: '蒜末', icon: '🧄' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '西兰花切小朵，焯水备用',
                    '热锅加入少量橄榄油，爆香蒜末',
                    '加入西兰花翻炒均匀，加盐调味即可'
                ],
                medicalBasis: '西兰花富含维生素和纤维，焯水后脂肪含量极低。[中国居民膳食指南]'
            },
            {
                name: '苦瓜炒鸡胸肉',
                image: '食谱图片/胆囊炎/5.jpeg',
                ingredients: [
                    { name: '苦瓜', icon: '🥒' },
                    { name: '鸡胸肉', icon: '🐔' },
                    { name: '蒜末', icon: '🧄' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '苦瓜切片，用盐腌制10分钟后洗净',
                    '鸡胸肉切丝，用少量盐腌制',
                    '热锅加入橄榄油，爆香蒜末',
                    '加入鸡胸肉炒至变色，再加入苦瓜翻炒',
                    '加盐调味，炒至苦瓜断生即可'
                ],
                medicalBasis: '苦瓜清热解毒，鸡胸肉提供优质蛋白，脂肪含量低。[胆囊炎饮食指南]'
            },
            {
                name: '绿豆芽炒瘦肉丝',
                image: '食谱图片/胆囊炎/6.jpeg',
                ingredients: [
                    { name: '绿豆芽', icon: '🌱' },
                    { name: '瘦猪肉', icon: '🥩' },
                    { name: '蒜末', icon: '🧄' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '绿豆芽洗净，瘦猪肉切丝',
                    '热锅加入少量橄榄油，爆香蒜末',
                    '加入肉丝炒至变色，再加入绿豆芽翻炒',
                    '加盐调味，炒至豆芽断生即可'
                ],
                medicalBasis: '绿豆芽富含维生素C，瘦肉提供优质蛋白，低脂健康。[胆囊炎饮食指南]'
            },
            {
                name: '山药木耳汤',
                image: '食谱图片/胆囊炎/7.jpeg',
                ingredients: [
                    { name: '山药', icon: '🍠' },
                    { name: '黑木耳', icon: '🍄' },
                    { name: '葱花', icon: '🌿' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '山药去皮切片，黑木耳泡发',
                    '锅中加水煮沸，放入山药和木耳煮15分钟',
                    '加入盐和葱花调味即可'
                ],
                medicalBasis: '山药健脾益胃，木耳富含纤维，脂肪含量极低。[中国居民膳食指南]'
            },
            {
                name: '清炖白萝卜牛肉',
                image: '食谱图片/胆囊炎/8.jpeg',
                ingredients: [
                    { name: '白萝卜', icon: '🫒' },
                    { name: '瘦牛肉', icon: '🥩' },
                    { name: '姜片', icon: '🌶️' },
                    { name: '葱段', icon: '🌿' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '瘦牛肉切块，白萝卜切块',
                    '锅中加水，放入牛肉、姜片、葱段',
                    '煮沸后转小火炖煮1小时',
                    '加入白萝卜再炖煮30分钟',
                    '加盐调味即可'
                ],
                medicalBasis: '瘦牛肉提供优质蛋白，白萝卜助消化，清炖方式健康。[胆囊炎饮食指南]'
            },
            {
                name: '紫苏菊花粥',
                image: '食谱图片/胆囊炎/9.jpeg',
                ingredients: [
                    { name: '紫苏', icon: '🍃' },
                    { name: '菊花', icon: '🌼' },
                    { name: '粳米', icon: '🌾' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '粳米淘洗干净',
                    '先煮粳米至八成熟',
                    '再加入紫苏和菊花煮沸',
                    '煮至粘稠即可'
                ],
                medicalBasis: '紫苏和菊花有消炎利胆的作用，适合胆囊炎患者。[胆囊炎饮食指南]'
            },
            {
                name: '藜麦蔬菜沙拉',
                image: '食谱图片/胆囊炎/10.jpeg',
                ingredients: [
                    { name: '藜麦', icon: '🌾' },
                    { name: '黄瓜', icon: '🥒' },
                    { name: '胡萝卜', icon: '🥕' },
                    { name: '玉米粒', icon: '🌽' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '柠檬汁', icon: '🍋' }
                ],
                method: [
                    '藜麦煮熟后放凉',
                    '黄瓜和胡萝卜切丁',
                    '将所有食材混合，加入橄榄油和柠檬汁调味',
                    '拌匀后即可食用'
                ],
                medicalBasis: '藜麦是完整的植物蛋白来源，搭配蔬菜提供丰富的纤维和维生素。[中国居民膳食指南]'
            },
            {
                name: '玉米须炖蚌肉',
                image: '食谱图片/胆囊炎/11.jpeg',
                ingredients: [
                    { name: '玉米须', icon: '🌽' },
                    { name: '蚌肉', icon: '🦪' },
                    { name: '姜片', icon: '🌶️' },
                    { name: '葱段', icon: '🌿' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '蚌肉洗净切块，玉米须洗净',
                    '锅中加水，放入蚌肉、玉米须、姜片、葱段',
                    '煮沸后转小火炖煮1小时',
                    '加盐调味即可'
                ],
                medicalBasis: '玉米须具有利胆泄热、利湿作用，蚌肉提供优质蛋白，脂肪含量低。[胆囊炎饮食指南]'
            },
            {
                name: '蒲公英粥',
                image: '食谱图片/胆囊炎/12.jpeg',
                ingredients: [
                    { name: '蒲公英', icon: '🌱' },
                    { name: '粳米', icon: '🌾' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '粳米淘洗干净',
                    '蒲公英洗净切碎',
                    '先煮粳米至半熟',
                    '再加入蒲公英煮至粘稠即可'
                ],
                medicalBasis: '蒲公英具有清热解毒、消炎利胆的作用，适合胆囊炎患者食用。[胆囊炎饮食指南]'
            }
        ],
        exercise: [
            '进行轻度到中度的有氧运动',
            '如散步、瑜伽等',
            '避免剧烈运动',
            '饭后适当活动，促进消化'
        ],
        lifestyle: [
            '规律饮食，定时定量',
            '保持情绪稳定',
            '避免过度劳累',
            '定期复查'
        ],
        greenLightFoods: [
            { name: '绿叶蔬菜', icon: '🥬' },
            { name: '水果', icon: '🍎' },
            { name: '瘦肉', icon: '🥩' },
            { name: '鱼类', icon: '🐟' },
            { name: '燕麦', icon: '🌾' },
            { name: '豆类', icon: '🌱' },
            { name: '全谷物', icon: '🌾' },
            { name: '坚果', icon: '🥜' },
            { name: '绿茶', icon: '🍵' },
            { name: '西兰花', icon: '🥦' },
            { name: '菌菇', icon: '🍄' }
        ],
        yellowLightFoods: [
            { name: '鸡蛋', icon: '🥚' },
            { name: '脱脂乳制品', icon: '🥛' },
            { name: '酸奶', icon: '🥛' },
            { name: '红薯', icon: '🍠' },
            { name: '糙米', icon: '🍚' },
            { name: '胡萝卜', icon: '🥕' },
            { name: '苹果', icon: '🍎' },
            { name: '柑橘类水果', icon: '🍊' },
            { name: '豆腐', icon: '⬜' },
            { name: '玉米', icon: '🌽' }
        ],
        redLightFoods: [
            { name: '油炸食品', icon: '🍟' },
            { name: '肥肉', icon: '🥓' },
            { name: '全脂乳制品', icon: '🥛' },
            { name: '加工肉类', icon: '🌭' },
            { name: '黄油', icon: '🧈' },
            { name: '奶油', icon: '🥛' },
            { name: '巧克力', icon: '🍫' },
            { name: '蛋糕', icon: '🎂' },
            { name: '薯条', icon: '🍟' },
            { name: '坚果酱', icon: '🥜' }
        ]
    },
    'hyperglycemia': {
        title: '高血糖建议',
        diet: [
            '控制碳水化合物摄入量',
            '选择低升糖指数食物',
            '增加膳食纤维摄入',
            '规律进餐，避免暴饮暴食'
        ],
        recipes: [
            {
                name: '燕麦蓝莓粥',
                image: '食谱图片/高血糖/1.jpeg',
                ingredients: [
                    { name: '燕麦片', icon: '🌾' },
                    { name: '蓝莓', icon: '🫐' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '燕麦片加水煮沸，转小火煮15分钟',
                    '加入蓝莓继续煮2分钟',
                    '稍凉后即可食用'
                ],
                medicalBasis: '燕麦富含可溶性纤维，有助于控制血糖，蓝莓富含抗氧化剂。[美国糖尿病协会]'
            },
            {
                name: '苦瓜炒鸡蛋',
                image: '食谱图片/高血糖/2.jpeg',
                ingredients: [
                    { name: '苦瓜', icon: '🥒' },
                    { name: '鸡蛋', icon: '🥚' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '苦瓜切片，用盐腌制10分钟后洗净',
                    '鸡蛋打散备用',
                    '热锅加入少量橄榄油，先炒鸡蛋至半熟盛起',
                    '再加入少量橄榄油炒苦瓜至断生',
                    '最后加入鸡蛋，加盐调味炒匀即可'
                ],
                medicalBasis: '苦瓜含有类似胰岛素的成分，有助于降低血糖，鸡蛋提供优质蛋白。[美国糖尿病协会]'
            },
            {
                name: '西兰花炒虾仁',
                image: '食谱图片/高血糖/3.jpeg',
                ingredients: [
                    { name: '西兰花', icon: '🥦' },
                    { name: '虾仁', icon: '🦐' },
                    { name: '蒜末', icon: '🧄' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '西兰花切小朵，焯水备用',
                    '虾仁洗净',
                    '热锅加入少量橄榄油，爆香蒜末',
                    '加入虾仁炒至变色，再加入西兰花翻炒',
                    '加盐调味即可'
                ],
                medicalBasis: '西兰花富含纤维和维生素，虾仁提供优质蛋白，升糖指数低。[美国糖尿病协会]'
            },
            {
                name: '藜麦蔬菜沙拉',
                image: '食谱图片/高血糖/4.jpeg',
                ingredients: [
                    { name: '藜麦', icon: '🌾' },
                    { name: '黄瓜', icon: '🥒' },
                    { name: '樱桃番茄', icon: '🍅' },
                    { name: '紫甘蓝', icon: '🥬' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '柠檬汁', icon: '🍋' }
                ],
                method: [
                    '藜麦煮熟后放凉',
                    '黄瓜、樱桃番茄、紫甘蓝切丁',
                    '将所有食材混合，加入橄榄油和柠檬汁调味',
                    '拌匀后即可食用'
                ],
                medicalBasis: '藜麦是完整的植物蛋白来源，低升糖指数，搭配蔬菜提供丰富的纤维。[美国糖尿病协会]'
            },
            {
                name: '蒸蛋配绿叶蔬菜',
                image: '食谱图片/高血糖/5.jpeg',
                ingredients: [
                    { name: '鸡蛋', icon: '🥚' },
                    { name: '菠菜', icon: '🥬' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '鸡蛋打散，加1.5倍温水搅匀，过筛去泡沫',
                    '盖上保鲜膜，蒸锅上汽后蒸10分钟',
                    '菠菜用少量橄榄油炒熟，加盐调味',
                    '蒸蛋和炒蔬菜一起食用'
                ],
                medicalBasis: '鸡蛋提供优质蛋白，绿叶蔬菜富含叶酸和维生素，蒸制方式健康。[美国糖尿病协会]'
            },
            {
                name: '牛油果坚果沙拉',
                image: '食谱图片/高血糖/6.jpeg',
                ingredients: [
                    { name: '牛油果', icon: '🥑' },
                    { name: '混合坚果', icon: '🥜' },
                    { name: '生菜', icon: '🥬' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '柠檬汁', icon: '🍋' }
                ],
                method: [
                    '牛油果切片，混合坚果切碎',
                    '生菜洗净撕成小片',
                    '将所有食材混合，加入橄榄油和柠檬汁调味',
                    '拌匀后即可食用'
                ],
                medicalBasis: '牛油果富含健康脂肪，坚果提供蛋白质和纤维，有助于血糖控制。[美国糖尿病协会]'
            },
            {
                name: '黑豆蔬菜汤',
                image: '食谱图片/高血糖/7.jpeg',
                ingredients: [
                    { name: '黑豆', icon: '🌱' },
                    { name: '胡萝卜', icon: '🥕' },
                    { name: '洋葱', icon: '🧅' },
                    { name: '西红柿', icon: '🍅' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '黑豆提前浸泡并煮熟',
                    '胡萝卜、洋葱、西红柿切丁',
                    '锅中加水，放入所有蔬菜煮至软烂',
                    '加入煮熟的黑豆，再煮5分钟',
                    '加盐调味即可'
                ],
                medicalBasis: '黑豆富含植物蛋白和纤维，有助于控制血糖，蔬菜提供丰富的维生素。[美国糖尿病协会]'
            },
            {
                name: '蒸南瓜',
                image: '食谱图片/高血糖/8.jpeg',
                ingredients: [
                    { name: '南瓜', icon: '🎃' },
                    { name: '肉桂粉', icon: '🌶️' }
                ],
                method: [
                    '南瓜去皮切块，放入蒸锅',
                    '大火蒸15分钟至软烂',
                    '取出后撒上少量肉桂粉即可'
                ],
                medicalBasis: '南瓜富含β-胡萝卜素和膳食纤维，肉桂有助于血糖控制，蒸制方式保留营养。[美国糖尿病协会]'
            },
            {
                name: '奇亚籽酸奶',
                image: '食谱图片/高血糖/9.jpeg',
                ingredients: [
                    { name: '奇亚籽', icon: '🌱' },
                    { name: '无糖酸奶', icon: '🥛' },
                    { name: '蓝莓', icon: '🫐' }
                ],
                method: [
                    '奇亚籽与无糖酸奶混合，冷藏2小时',
                    '食用前加入蓝莓即可'
                ],
                medicalBasis: '奇亚籽富含纤维和Omega-3脂肪酸，无糖酸奶提供蛋白质，有助于血糖控制。[美国糖尿病协会]'
            },
            {
                name: '清蒸三文鱼配芦笋',
                image: '食谱图片/高血糖/10.jpeg',
                ingredients: [
                    { name: '三文鱼', icon: '🐟' },
                    { name: '芦笋', icon: '🥬' },
                    { name: '柠檬汁', icon: '🍋' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '三文鱼洗净，芦笋切段',
                    '三文鱼和芦笋放入蒸锅，撒上盐',
                    '水开后蒸10分钟',
                    '出锅后淋上柠檬汁即可'
                ],
                medicalBasis: '三文鱼富含Omega-3脂肪酸，芦笋富含纤维，蒸制方式健康。[美国糖尿病协会]'
            },
            {
                name: '紫薯燕麦饼',
                image: '食谱图片/高血糖/11.jpeg',
                ingredients: [
                    { name: '紫薯', icon: '🍠' },
                    { name: '燕麦片', icon: '🌾' },
                    { name: '鸡蛋', icon: '🥚' }
                ],
                method: [
                    '紫薯蒸熟后压成泥',
                    '加入燕麦片和鸡蛋拌匀',
                    '平底锅刷少量橄榄油，将混合物压成小饼状煎熟'
                ],
                medicalBasis: '紫薯富含膳食纤维，燕麦提供可溶性纤维，有助于血糖控制。[美国糖尿病协会]'
            },
            {
                name: '黄瓜坚果沙拉',
                image: '食谱图片/高血糖/12.jpeg',
                ingredients: [
                    { name: '黄瓜', icon: '🥒' },
                    { name: '混合坚果', icon: '🥜' },
                    { name: '薄荷叶', icon: '🌿' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '柠檬汁', icon: '🍋' }
                ],
                method: [
                    '黄瓜切片，混合坚果切碎',
                    '将所有食材混合，加入橄榄油和柠檬汁调味',
                    '拌匀后即可食用'
                ],
                medicalBasis: '黄瓜水分高热量低，坚果提供健康脂肪和蛋白质，有助于血糖控制。[美国糖尿病协会]'
            }
        ],
        exercise: [
            '进行规律的有氧运动',
            '如快走、游泳、骑自行车',
            '餐后适当活动',
            '避免空腹运动'
        ],
        lifestyle: [
            '规律作息，保证充足睡眠',
            '控制体重',
            '定期监测血糖',
            '遵医嘱用药'
        ],
        greenLightFoods: [
            { name: '绿叶蔬菜', icon: '🥬' },
            { name: '深海鱼', icon: '🐟' },
            { name: '坚果', icon: '🥜' },
            { name: '燕麦', icon: '🌾' },
            { name: '豆类', icon: '🌱' },
            { name: '蓝莓', icon: '🫐' },
            { name: '西兰花', icon: '🥦' },
            { name: '肉桂', icon: '🌶️' },
            { name: '绿茶', icon: '🍵' },
            { name: '鳄梨', icon: '🥑' },
            { name: '菌菇', icon: '🍄' }
        ],
        yellowLightFoods: [
            { name: '瘦肉', icon: '🥩' },
            { name: '鸡蛋', icon: '🥚' },
            { name: '脱脂乳制品', icon: '🥛' },
            { name: '全谷物', icon: '🌾' },
            { name: '红薯', icon: '🍠' },
            { name: '苹果', icon: '🍎' },
            { name: '酸奶', icon: '🥛' },
            { name: '柑橘类水果', icon: '🍊' },
            { name: '胡萝卜', icon: '🥕' },
            { name: '荞麦', icon: '🌾' }
        ],
        redLightFoods: [
            { name: '精制糖', icon: ' 🍬' },
            { name: '糕点甜品', icon: '🍰' },
            { name: '含糖饮料', icon: '🥤' },
            { name: '白面包', icon: '🍞' },
            { name: '白米饭', icon: '🍚' },
            { name: '薯片', icon: '🥔' },
            { name: '冰淇淋', icon: '🍦' },
            { name: '蜂蜜', icon: '🍯' },
            { name: '果汁', icon: '🧃' },
            { name: '糖果', icon: '🍭' }
        ]
    },
    // 肾本稳固类别
    'hyperuricemia': {
        title: '高尿酸建议',
        diet: [
            '限制高嘌呤食物摄入',
            '增加低脂乳制品摄入',
            '多饮水，每日2000ml以上',
            '限制果糖摄入'
        ],
        recipes: [
            {
                name: '凉拌苦瓜',
                image: '食谱图片/高尿酸/1.jpeg',
                ingredients: [
                    { name: '苦瓜', icon: '🥒' },
                    { name: '盐', icon: '🧂' },
                    { name: '醋', icon: '🍶' }
                ],
                method: [
                    '苦瓜切成丝',
                    '加入少量盐巴和醋拌匀',
                    '腌制10分钟后即可食用'
                ],
                medicalBasis: '苦瓜富含维生素C和食物纤维，有助于降低血尿酸水平。[高尿酸饮食指南]'
            },
            {
                name: '清炒芦笋',
                image: '食谱图片/高尿酸/2.jpeg',
                ingredients: [
                    { name: '芦笋', icon: '🥬' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '蒜末', icon: '🧄' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '芦笋洗净切段，焯水',
                    '热锅加入少量橄榄油，爆香蒜末',
                    '加入芦笋快速翻炒',
                    '加盐调味即可'
                ],
                medicalBasis: '芦笋是一种低卡、低嘌呤的蔬菜，含有丰富的维生素C和矿物质。[高尿酸饮食指南]'
            },
            {
                name: '蒸鳕鱼',
                image: '食谱图片/高尿酸/3.jpeg',
                ingredients: [
                    { name: '鳕鱼', icon: '🐟' },
                    { name: '姜末', icon: '🌶️' },
                    { name: '葱段', icon: '🌿' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '鳕鱼洗净切片',
                    '加入少量姜末、葱段和盐腌制10分钟',
                    '放入蒸锅蒸10分钟至熟透即可'
                ],
                medicalBasis: '鳕鱼是一种富含蛋白质、低嘌呤的鱼类，适合痛风患者食用。[高尿酸饮食指南]'
            },
        
            {
                name: '蘑菇婴儿菜炖鲫鱼',
                image: '食谱图片/高尿酸/4.jpeg',
                ingredients: [
                    { name: '蘑菇', icon: '🍄' },
                    { name: '婴儿菜', icon: '🥬' },
                    { name: '鲫鱼', icon: '🐟' },
                    { name: '盐', icon: '🧂' },
                    { name: '胡椒粉', icon: '🌶️' }
                ],
                method: [
                    '蘑菇切片，婴儿菜洗净，',
                    '锅中加入水，放入蘑菇和婴儿菜炖煮',
                    '加入鲫鱼',
                    '用适量的盐和胡椒粉调味即可'
                ],
                medicalBasis: '该菜肴既有鱼类蛋白，又含有丰富的蔬菜，嘌呤含量适中。[高尿酸饮食指南]'
            },
        
            {
                name: '菠菜木耳沙拉',
                image: '食谱图片/高尿酸/5.jpeg',
                ingredients: [
                    { name: '菠菜', icon: '🥬' },
                    { name: '木耳', icon: '🍄' },
                    { name: '小番茄', icon: '🍅' },
                    { name: '芝麻酱', icon: '🥜' },
                    { name: '盐', icon: '🧂' },
                    { name: '橄榄油', icon: '🫒' }
                ],
                method: [
                    '菠菜用沸水烫一下，待凉后切成小碎片',
                    '木耳洗净，小番茄切丁',
                    '芝麻酱、盐和橄榄油一起混合调成酱汁',
                    '将所有原料混合拌匀即可'
                ],
                medicalBasis: '菠菜和木耳都是低嘌呤食物，富含纤维和维生素。[高尿酸饮食指南]'
            },
            {
                name: '烤三文鱼',
                image: '食谱图片/高尿酸/6.jpeg',
                ingredients: [
                    { name: '三文鱼', icon: '🐟' },
                    { name: '洋葱', icon: '🧅' },
                    { name: '柠檬汁', icon: '🍋' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '海盐', icon: '🧂' }
                ],
                method: [
                    '在烤盘上铺一层洋葱',
                    '将三文鱼放在洋葱上',
                    '淋上柠檬汁和橄榄油，撒上海盐',
                    '放入预热至175°C的烤箱烤15分钟即可'
                ],
                medicalBasis: '三文鱼富含Omega-3脂肪酸，适量食用有助于降低炎症反应。[高尿酸饮食指南]'
            },
           
            {
                name: '水煮娃娃菜',
                image: '食谱图片/高尿酸/7.jpeg',
                ingredients: [
                    { name: '娃娃菜', icon: '🥬' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '娃娃菜洗净',
                    '锅中加水煮沸，放入娃娃菜',
                    '煮熟后加少量盐调味即可'
                ],
                medicalBasis: '娃娃菜是低嘌呤蔬菜，水煮方式减少油脂摄入。[高尿酸饮食指南]'
            },
            {
                name: '洋葱炒鸡蛋',
                image: '食谱图片/高尿酸/8.jpeg',
                ingredients: [
                    { name: '洋葱', icon: '🧅' },
                    { name: '鸡蛋', icon: '🥚' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '洋葱切丝，鸡蛋打散',
                    '热锅加入少量橄榄油，先炒鸡蛋至半熟盛起',
                    '再加入少量橄榄油炒洋葱至软',
                    '最后加入鸡蛋，加盐调味炒匀即可'
                ],
                medicalBasis: '鸡蛋是低嘌呤高蛋白食物，洋葱有助于降低尿酸水平。[高尿酸饮食指南]'
            }
        ],
        exercise: [
            '进行中等强度有氧运动',
            '控制体重，避免肥胖',
            '避免剧烈运动',
            '运动后及时补充水分'
        ],
        lifestyle: [
            '戒酒，特别是啤酒',
            '规律作息',
            '避免受凉',
            '定期监测尿酸水平'
        ],
        greenLightFoods: [
            { name: '低脂乳制品', icon: '🥛' },
            { name: '绿叶蔬菜', icon: '🥬' },
            { name: '深海鱼', icon: '🐟' },
            { name: '坚果', icon: '🥜' },
            { name: '燕麦', icon: '🌾' },
            { name: '樱桃', icon: '🍒' },
            { name: '咖啡', icon: '☕' },
            { name: '西兰花', icon: '🥦' },
            { name: '蓝莓', icon: '🫐' },
            { name: '绿茶', icon: '🍵' }
        ],
        yellowLightFoods: [
            { name: '瘦肉', icon: '🥩' },
            { name: '鸡蛋', icon: '🥚' },
            { name: '豆类', icon: '🌱' },
            { name: '全谷物', icon: '🌾' },
            { name: '酸奶', icon: '🥛' },
            { name: '苹果', icon: '🍎' },
            { name: '红薯', icon: '🍠' },
            { name: '胡萝卜', icon: '🥕' },
            { name: '猕猴桃', icon: '🥝' },
            { name: '荞麦', icon: '🌾' },
            { name: '菌菇', icon: '🍄' }
        ],
        redLightFoods: [
            { name: '内脏', icon: '🍖' },
            { name: '海鲜', icon: '🐟' },
            { name: '贝类', icon: '🐚' },
            { name: '酵母', icon: '🍞' },
            { name: '贝类', icon: '🦪' },
            { name: '酒精', icon: '🍺' },
            { name: '含糖饮料', icon: '🥤' },
            { name: '肉汤', icon: '🍲' },
            { name: '豆汁', icon: '🥛' },
            { name: '浓茶', icon: '🍵' }
        ]
    },
    // 肠胃和顺类别
    'chronic-gastritis': {
        title: '慢性胃炎建议',
        diet: [
            '规律进餐，定时定量',
            '选择温和易消化的食物',
            '细嚼慢咽，避免狼吞虎咽',
            '避免刺激性食物'
        ],
        recipes: [
            {
                name: '山药小米粥',
                image: '食谱图片/慢性胃炎/1.jpeg',
                ingredients: [
                    { name: '山药', icon: '🍠' },
                    { name: '小米', icon: '🌾' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '山药去皮切小块',
                    '小米淘洗干净',
                    '将山药和小米一起放入锅中，加水煮沸',
                    '转小火煮30分钟至粘稠即可'
                ],
                medicalBasis: '山药具有健脾益胃、助消化的作用，小米粥清淡易消化，适合慢性胃炎患者食用。[慢性胃炎饮食指南]'
            },
            {
                name: '南瓜浓汤',
                image: '食谱图片/慢性胃炎/2.jpeg',
                ingredients: [
                    { name: '南瓜', icon: '🎃' },
                    { name: '牛奶', icon: '🥛' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '南瓜去皮切块，蒸熟',
                    '将蒸熟的南瓜与少量牛奶一起放入搅拌机打成泥',
                    '倒回锅中加热，加盐调味',
                    '煮沸后即可食用'
                ],
                medicalBasis: '南瓜富含维生素和膳食纤维，有助于保护胃黏膜，牛奶能中和胃酸。[慢性胃炎饮食指南]'
            },
            
            {
                name: '白萝卜炖牛肉',
                image: '食谱图片/慢性胃炎/3.jpeg',
                ingredients: [
                    { name: '牛肉', icon: '🥩' },
                    { name: '白萝卜', icon: '🫒' },
                    { name: '姜片', icon: '🌶️' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '牛肉切块焯水，白萝卜切块',
                    '将牛肉、姜片放入锅中，加水炖煮1小时',
                    '加入白萝卜再炖煮30分钟',
                    '加盐调味即可'
                ],
                medicalBasis: '牛肉富含优质蛋白质，白萝卜有助于消化，炖煮方式温和不刺激。[慢性胃炎饮食指南]'
            },
            
            {
                name: '胡萝卜土豆泥',
                image: '食谱图片/慢性胃炎/4.jpeg',
                ingredients: [
                    { name: '胡萝卜', icon: '🥕' },
                    { name: '土豆', icon: '🥔' },
                    { name: '牛奶', icon: '🥛' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '胡萝卜和土豆去皮切块，蒸熟',
                    '将蒸熟的蔬菜与少量牛奶一起压成泥',
                    '加盐调味即可'
                ],
                medicalBasis: '胡萝卜和土豆富含维生素和纤维，蒸煮后压成泥易于消化，适合胃炎患者。[慢性胃炎饮食指南]'
            },
           
  
            {
                name: '清蒸鲈鱼',
                image: '食谱图片/慢性胃炎/5.jpeg',
                ingredients: [
                    { name: '鲈鱼', icon: '🐟' },
                    { name: '姜丝', icon: '🌶️' },
                    { name: '葱丝', icon: '🌿' },
                    { name: '蒸鱼豉油', icon: '🍶' }
                ],
                method: [
                    '鲈鱼洗净，两面划几刀',
                    '鱼身上放姜丝，入蒸锅大火蒸8分钟',
                    '出锅后倒掉蒸出的水',
                    '撒上葱丝，淋上蒸鱼豉油即可'
                ],
                medicalBasis: '鲈鱼肉质细嫩易消化，富含优质蛋白质，蒸制方式不油腻。[慢性胃炎饮食指南]'
            },
            {
                name: '莲子百合粥',
                image: '食谱图片/慢性胃炎/6.jpeg',
                ingredients: [
                    { name: '莲子', icon: '🌱' },
                    { name: '百合', icon: '🌸' },
                    { name: '粳米', icon: '🌾' },
                    { name: '冰糖', icon: '🍬' }
                ],
                method: [
                    '莲子去芯，百合洗净',
                    '粳米淘洗干净',
                    '将所有材料放入锅中，加水煮沸',
                    '转小火煮40分钟至粘稠，加冰糖调味'
                ],
                medicalBasis: '莲子和百合具有养胃安神的作用，粥品温和不刺激胃黏膜。[慢性胃炎饮食指南]'
            },
            {
                name: '冬瓜排骨汤',
                image: '食谱图片/慢性胃炎/7.jpeg',
                ingredients: [
                    { name: '排骨', icon: '🍖' },
                    { name: '冬瓜', icon: '🍈' },
                    { name: '姜片', icon: '🌶️' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '排骨焯水去血沫',
                    '冬瓜去皮切块',
                    '将排骨、姜片放入锅中，加水炖煮40分钟',
                    '加入冬瓜再煮20分钟',
                    '加盐调味即可'
                ],
                medicalBasis: '排骨提供蛋白质，冬瓜利尿消肿，汤品清淡营养丰富。[慢性胃炎饮食指南]'
            },
       
            {
                name: '卷心菜汤',
                image: '食谱图片/慢性胃炎/8.jpeg',
                ingredients: [
                    { name: '卷心菜', icon: '🥬' },
                    { name: '胡萝卜', icon: '🥕' },
                    { name: '洋葱', icon: '🧅' },
                    { name: '清水', icon: '💧' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '卷心菜切丝，胡萝卜切薄片，洋葱切丝',
                    '锅中加水，放入所有蔬菜',
                    '大火煮开后转小火煮20分钟',
                    '加少量盐调味即可'
                ],
                medicalBasis: '卷心菜富含维生素U，有助于修复胃黏膜，胡萝卜提供维生素A，汤品温和易消化。[慢性胃炎饮食指南]'
            },
            
        ],
        exercise: [
            '进行轻度运动，如散步',
            '饭后适当活动',
            '避免剧烈运动',
            '保持规律作息'
        ],
        lifestyle: [
            '戒烟限酒',
            '保持情绪稳定',
            '避免熬夜',
            '注意保暖'
        ],
        greenLightFoods: [
            { name: '燕麦', icon: '🌾' },
            { name: '香蕉', icon: '🍌' },
            { name: '绿叶蔬菜', icon: '🥬' },
            { name: '瘦肉', icon: '🥩' },
            { name: '鸡蛋', icon: '🥚' },
            { name: '南瓜', icon: '🎃' },
            { name: '土豆', icon: '🥔' },
            { name: '西兰花', icon: '🥦' },
            { name: '豆腐', icon: '⬜' },
            { name: '酸奶', icon: '🥛' },
            { name: '菌菇', icon: '🍄' }
        ],
        yellowLightFoods: [
            { name: '全谷物', icon: '🌾' },
            { name: '鱼类', icon: '🐟' },
            { name: '脱脂乳制品', icon: '🥛' },
            { name: '苹果', icon: '🍎' },
            { name: '红薯', icon: '🍠' },
            { name: '胡萝卜', icon: '🥕' },
            { name: '白米饭', icon: '🍚' },
            { name: '面条', icon: '🍝' },
            { name: '蛋白质奶昔', icon: '🥛' },
            { name: '猕猴桃', icon: '🥝' }
        ],
        redLightFoods: [
            { name: '辛辣食物', icon: '🌶️' },
            { name: '酸性食物', icon: '🍋' },
            { name: '油炸食品', icon: '🍟' },
            { name: '咖啡', icon: '☕' },
            { name: '酒精', icon: '🍺' },
            { name: '碳酸饮料', icon: '🥤' },
            { name: '巧克力', icon: '🍫' },
            { name: '薄荷', icon: '🌿' },
            { name: '柑橘类水果', icon: '🍊' },
            { name: '番茄', icon: '🍅' }
        ]
    },
    'acid-reflux': {
        title: '胃反酸建议',
        diet: [
            '少量多餐，避免过饱',
            '避免餐后立即平躺',
            '选择碱性食物',
            '避免刺激性食物'
        ],
        recipes: [
            {
                name: '小米南瓜粥',
                image: '食谱图片/胃反酸/1.jpeg',
                ingredients: [
                    { name: '小米', icon: '🌾' },
                    { name: '南瓜', icon: '🎃' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '南瓜去皮切小块',
                    '小米淘洗干净',
                    '锅中加水，放入小米和南瓜',
                    '大火煮开后转小火煮30分钟至粘稠',
                    '稍凉后即可食用'
                ],
                medicalBasis: '小米富含碳水化合物，易于消化，有助于生成营养物质，保护胃黏膜；南瓜含有果胶，可保护胃黏膜免受胃酸刺激。[胃反酸饮食指南]'
            },
            {
                name: '山药莲子粥',
                image: '食谱图片/胃反酸/2.jpeg',
                ingredients: [
                    { name: '山药', icon: '🍠' },
                    { name: '莲子', icon: '菂' },
                    { name: '粳米', icon: '🌾' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '山药去皮切块，莲子去心',
                    '粳米淘洗干净',
                    '将所有材料放入锅中，加水煮沸',
                    '转小火煮40分钟至粘稠',
                    '稍凉后即可食用'
                ],
                medicalBasis: '山药具有健脾益胃功效，莲子能补脾止泻，两者结合可有效缓解胃反酸症状。[胃反酸饮食指南]'
            },
       
         
            {
                name: '蒸蛋羹',
                image: '食谱图片/胃反酸/3.jpeg',
                ingredients: [
                    { name: '鸡蛋', icon: '🥚' },
                    { name: '温水', icon: '💧' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '鸡蛋打散，加入1.5倍温水',
                    '加少量盐调味',
                    '过筛去泡沫',
                    '盖上保鲜膜，蒸10-15分钟',
                    '稍凉后即可食用'
                ],
                medicalBasis: '蒸蛋羹质地柔软，易于消化吸收，不会刺激胃部，适合胃反酸患者食用。[胃反酸饮食指南]'
            },
   
            {
                name: '白扁豆茯苓粥',
                image: '食谱图片/胃反酸/4.jpeg',
                ingredients: [
                    { name: '白扁豆', icon: '🌾' },
                    { name: '茯苓', icon: '苓' },
                    { name: '粳米', icon: '🌾' },
                    { name: '生姜', icon: '🌶️' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '白扁豆提前浸泡，茯苓打粉',
                    '粳米淘洗干净',
                    '将所有材料放入锅中，加水煮沸',
                    '转小火煮40分钟至粘稠',
                    '稍凉后即可食用'
                ],
                medicalBasis: '白扁豆健脾化湿，茯苓健脾安神，生姜温胃散寒，适合脾胃虚寒型胃反酸患者。[胃反酸饮食指南]'
            },
            {
                name: '银耳百合粥',
                image: '食谱图片/胃反酸/5.jpeg',
                ingredients: [
                    { name: '银耳', icon: '🍄' },
                    { name: '百合', icon: '百合' },
                    { name: '粳米', icon: '🌾' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '银耳泡发，撕成小朵',
                    '百合洗净，粳米淘洗干净',
                    '将所有材料放入锅中，加水煮沸',
                    '转小火煮40分钟至粘稠',
                    '稍凉后即可食用'
                ],
                medicalBasis: '银耳和百合具有滋阴润燥功效，适合胃阴不足型胃反酸患者。[胃反酸饮食指南]'
            },
            {
                name: '菠菜粥',
                image: '食谱图片/胃反酸/6.jpeg',
                ingredients: [
                    { name: '菠菜', icon: '🥬' },
                    { name: '粳米', icon: '🌾' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '菠菜洗净切段，粳米淘洗干净',
                    '锅中加水，放入粳米煮沸',
                    '转小火煮20分钟',
                    '加入菠菜再煮5分钟',
                    '稍凉后即可食用'
                ],
                medicalBasis: '菠菜属于碱性蔬菜，有助于中和胃酸分泌过多的症状，还能补充膳食纤维。[胃反酸饮食指南]'
            },
            {
                name: '白菜豆腐汤',
                image: '食谱图片/胃反酸/7.jpeg',
                ingredients: [
                    { name: '白菜', icon: '🥬' },
                    { name: '豆腐', icon: '⬜' },
                    { name: '生姜', icon: '🌶️' },
                    { name: '盐', icon: '🧂' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '白菜洗净切段，豆腐切块',
                    '锅中加水，放入白菜和生姜煮沸',
                    '转小火煮15分钟',
                    '加入豆腐再煮5分钟',
                    '加盐调味即可'
                ],
                medicalBasis: '白菜富含维生素和膳食纤维，豆腐质地柔软，两者结合易于消化，能缓解胃部不适。[胃反酸饮食指南]'
            },
            {
                name: '鸡肉蔬菜糊',
                image: '食谱图片/胃反酸/8.jpeg',
                ingredients: [
                    { name: '鸡肉', icon: '🐔' },
                    { name: '胡萝卜', icon: '🥕' },
                    { name: '土豆', icon: '🥔' },
                    { name: '盐', icon: '🧂' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '鸡肉煮熟撕成丝，胡萝卜和土豆切小块',
                    '将所有材料放入锅中，加水煮沸',
                    '转小火煮20分钟至软烂',
                    '用搅拌机打成糊状',
                    '稍凉后即可食用'
                ],
                medicalBasis: '鸡肉和蔬菜一起煮成糊状，易于消化吸收，有效缓解胃酸，同时提供营养。[胃反酸饮食指南]'
            }
        ],
        exercise: [
            '进行轻度运动',
            '饭后散步',
            '避免弯腰动作',
            '睡前2-3小时避免进食'
        ],
        lifestyle: [
            '抬高床头',
            '戒烟限酒',
            '控制体重',
            '避免紧身衣物'
        ],
        greenLightFoods: [
            { name: '燕麦', icon: '🌾' },
            { name: '香蕉', icon: '🍌' },
            { name: '西瓜', icon: '🍉' },
            { name: '绿叶蔬菜', icon: '🥬' },
            { name: '姜', icon: '🌶️' },
            { name: '芦荟汁', icon: '🍹' },
            { name: '瘦肉', icon: '🥩' },
            { name: '土豆', icon: '🥔' },
            { name: '南瓜', icon: '🎃' },
            { name: '豆腐', icon: '⬜' },
            { name: '菌菇', icon: '🍄' }
        ],
        yellowLightFoods: [
            { name: '全谷物', icon: '🌾' },
            { name: '鸡蛋', icon: '🥚' },
            { name: '脱脂乳制品', icon: '🥛' },
            { name: '苹果', icon: '🍎' },
            { name: '红薯', icon: '🍠' },
            { name: '白米饭', icon: '🍚' },
            { name: '面条', icon: '🍝' },
            { name: '鱼类', icon: '🐟' },
            { name: '猕猴桃', icon: '🥝' },
            { name: '胡萝卜', icon: '🥕' }
        ],
        redLightFoods: [
            { name: '柑橘类水果', icon: '🍊' },
            { name: '番茄', icon: '🍅' },
            { name: '咖啡', icon: '☕' },
            { name: '巧克力', icon: '🍫' },
            { name: '薄荷', icon: '🌿' },
            { name: '酒精', icon: '🍺' },
            { name: '油炸食品', icon: '🍟' },
            { name: '辛辣食物', icon: '🌶️' },
            { name: '碳酸饮料', icon: '🥤' },
            { name: '大蒜洋葱', icon: '🧄' }
        ]

    },
    // 肺气通畅类别
    'bronchitis': {
        title: '慢性支气管炎',
        diet: [
            '增加抗氧化食物摄入',
            '选择抗炎食物',
            '保持充足水分摄入',
            '避免刺激性食物'
        ],
        recipes: [
         
           
           
            {
                name: '白萝卜生姜汤',
                image: '食谱图片/慢性支气管炎/1.jpeg',
                ingredients: [
                    { name: '白萝卜', icon: '萝卜' },
                    { name: '生姜', icon: '🌶️' },
                    { name: '陈皮', icon: '皮' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '白萝卜洗净切片',
                    '生姜切片，陈皮洗净',
                    '将所有材料放入锅中',
                    '加水煮沸后转小火煮30分钟',
                    '去渣留液即可饮用'
                ],
                medicalBasis: '白萝卜具有促进消化、增强食欲、加快胃肠蠕动和止咳化痰的作用；生姜温肺散寒，适用于慢性支气管炎患者。[中国营养学会]'
            },
            {
                name: '杏仁粥',
                image: '食谱图片/慢性支气管炎/2.jpeg',
                ingredients: [
                    { name: '甜杏仁', icon: '杏' },
                    { name: '粳米', icon: '🌾' },
                    { name: '冰糖', icon: '🍬' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '甜杏仁用温水泡30分钟，去皮尖',
                    '粳米淘洗干净',
                    '将杏仁和粳米放入锅中',
                    '加水煮沸后转小火煮至成粥',
                    '加入冰糖调味即可'
                ],
                medicalBasis: '甜杏仁具有止咳平喘、润肺通便的功效；粳米养胃生津，适用于慢性支气管炎患者。[中国营养学会]'
            },
            {
                name: '银耳莲子羹',
                image: '食谱图片/慢性支气管炎/3.jpeg',
                ingredients: [
                    { name: '银耳', icon: '🍄' },
                    { name: '莲子', icon: '菂' },
                    { name: '冰糖', icon: '🍬' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '银耳泡发，撕成小朵',
                    '莲子去心',
                    '将银耳和莲子放入锅中',
                    '加水煮沸后转小火炖煮1小时',
                    '加入冰糖调味即可'
                ],
                medicalBasis: '银耳含有丰富的膳食纤维和微量元素，能够增强机体免疫力；莲子补脾止泻，两者合用有助于控制炎症发展。[中国营养学会]'
            },
            {
                name: '蜂蜜白萝卜汁',
                image: '食谱图片/慢性支气管炎/4.jpeg',
                ingredients: [
                    { name: '白萝卜', icon: '萝卜' },
                    { name: '蜂蜜', icon: '🍯' }
                ],
                method: [
                    '白萝卜洗净，挖空中心',
                    '放入蜂蜜，放入大碗',
                    '加清水蒸煮20分钟至熟透',
                    '每天早晚各1次，适量服用'
                ],
                medicalBasis: '白萝卜具有止咳化痰的作用；蜂蜜润肺止咳，适用于慢性支气管炎痰多、黏稠以及咯痰不爽者。[中国营养学会]'
            },
           
           
            {
                name: '银耳五果羹',
                image: '食谱图片/慢性支气管炎/5.jpeg',
                ingredients: [
                    { name: '银耳', icon: '🍄' },
                    { name: '梨', icon: '🍐' },
                    { name: '香蕉', icon: '🍌' },
                    { name: '红枣', icon: '枣' },
                    { name: '龙眼肉', icon: '肉' },
                    { name: '枸杞', icon: '杞' },
                    { name: '冰糖', icon: '🍬' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '银耳泡发，撕成小朵',
                    '梨切块，香蕉切片，红枣去核',
                    '将所有材料放入锅中',
                    '加水煮沸后转小火炖煮1小时',
                    '加入冰糖调味即可'
                ],
                medicalBasis: '银耳滋阴养颜，清热化痰；多种水果提供维生素，有助于慢性支气管炎患者滋阴润肺。[中国营养学会]'
            },
            {
                name: '胡萝卜南瓜饮',
                image: '食谱图片/慢性支气管炎/6.jpeg',
                ingredients: [
                    { name: '胡萝卜', icon: '🥕' },
                    { name: '南瓜', icon: '🎃' },
                    { name: '冰糖', icon: '🍬' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '胡萝卜和南瓜切块',
                    '将胡萝卜和南瓜加水煮熟',
                    '加入燕窝和冰糖再煮10分钟',
                    '稍凉后即可饮用'
                ],
                medicalBasis: '胡萝卜和南瓜富含维生素A，有助于呼吸道黏膜修复，适用于慢性支气管炎患者。[中国营养学会]'
            },
            {
                name: '莲藕排骨汤',
                image: '食谱图片/慢性支气管炎/7.jpeg',
                ingredients: [
                    { name: '莲藕', icon: '藕' },
                    { name: '排骨', icon: '🍖' },
                    { name: '生姜', icon: '🌶️' },
                    { name: '盐', icon: '🧂' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '莲藕去皮切块，排骨焯水',
                    '生姜切片',
                    '将所有材料放入锅中',
                    '加水煮沸后转小火炖煮1.5小时',
                    '加盐调味即可'
                ],
                medicalBasis: '莲藕具有清热生津、止咳化痰的功效；排骨提供蛋白质，有助于慢性支气管炎患者增强体质。[中国营养学会]'
            },
            {
                name: '山药鸡汤',
                image: '食谱图片/慢性支气管炎/8.jpeg',
                ingredients: [
                    { name: '山药', icon: '蓣' },
                    { name: '鸡肉', icon: '🐔' },
                    { name: '枸杞', icon: '杞' },
                    { name: '盐', icon: '🧂' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '山药去皮切块，鸡肉切块焯水',
                    '将所有材料放入锅中',
                    '加水煮沸后转小火炖煮1小时',
                    '加盐调味即可'
                ],
                medicalBasis: '山药具有健脾益胃、生津润燥的功效；鸡肉提供优质蛋白质，有助于慢性支气管炎患者增强免疫力。[中国营养学会]'
            },
            
        ],
        exercise: [
            '进行呼吸训练',
            '如腹式呼吸、缩唇呼吸',
            '适度有氧运动',
            '避免在污染环境中运动'
        ],
        lifestyle: [
            '戒烟，避免二手烟',
            '保持室内空气清新',
            '预防感冒',
            '规律作息'
        ],
        greenLightFoods: [
            { name: '绿叶蔬菜', icon: '🥬' },
            { name: '深海鱼', icon: '🐟' },
            { name: '姜黄', icon: '🌶️' },
            { name: '西兰花', icon: '🥦' },
            { name: '绿茶', icon: '🍵' },
            { name: '坚果', icon: '🥜' },
            { name: '柑橘类水果', icon: '🍊' },
            { name: '红薯', icon: '🍠' },
            { name: '蓝莓', icon: '🫐' },
            { name: '大蒜', icon: '🧄' },
            { name: '菌菇', icon: '🍄' }
        ],
        yellowLightFoods: [
            { name: '瘦肉', icon: '🥩' },
            { name: '鸡蛋', icon: '🥚' },
            { name: '全谷物', icon: '🌾' },
            { name: '脱脂乳制品', icon: '🥛' },
            { name: '苹果', icon: '🍎' },
            { name: '酸奶', icon: '🥛' },
            { name: '猕猴桃', icon: '🥝' },
            { name: '胡萝卜', icon: '🥕' },
            { name: '糙米', icon: '🍚' },
            { name: '豆腐', icon: '⬜' }
        ],
        redLightFoods: [
            { name: '加工肉类', icon: '🌭' },
            { name: '油炸食品', icon: '🍟' },
            { name: '高盐食品', icon: '🧂' },
            { name: '含糖饮料', icon: '🥤' },
            { name: '酒精', icon: '🍺' },
            { name: '咖啡', icon: '☕' },
            { name: '辛辣食物', icon: '🌶️' },
            { name: '乳制品', icon: '🥛' },
            { name: '糕点', icon: '🍰' },
            { name: '快餐食品', icon: '🍔' }
        ]
    },
     // 肺结节类别
    'pulmonary-nodules': {
        title: '肺结节建议',
        diet: [
            '多吃富含优质蛋白质的食物，如鸡蛋、瘦肉',
            '增加富含维生素的食物，如橙子、西红柿',
            '选择具有润肺功效的食物，如百合、银耳',
            '避免高糖饮食，如蛋糕、奶茶',
            '避免刺激性食物，如辣椒、胡椒'
        ],
        exercise: [
            '进行适度有氧运动，如散步、太极拳',
            '避免剧烈运动',
            '注意运动环境空气质量',
            '运动前后做好呼吸准备活动'
        ],
        lifestyle: [
            '严格戒烟，远离二手烟',
            '避免有害气体和粉尘环境',
            '保持室内空气清新',
            '规律作息，保证充足睡眠'
        ],
        greenLightFoods: [
            { name: '绿叶蔬菜', icon: '🥬' },
            { name: '深海鱼', icon: '🐟' },
            { name: '西兰花', icon: '🥦' },
            { name: '燕麦', icon: '🌾' },
            { name: '坚果', icon: '🥜' },
            { name: '柑橘类水果', icon: '🍊' },
            { name: '红薯', icon: '🍠' },
            { name: '蓝莓', icon: '🫐' },
            { name: '百合', icon: '🌸' },
            { name: '银耳', icon: '⬜' },
            { name: '菌菇', icon: '🍄' }
        ],
        yellowLightFoods: [
            { name: '瘦肉', icon: '🥩' },
            { name: '鸡蛋', icon: '🥚' },
            { name: '豆腐', icon: '⬜' },
            { name: '全谷物', icon: '🌾' },
            { name: '酸奶', icon: '🥛' },
            { name: '苹果', icon: '🍎' },
            { name: '胡萝卜', icon: '🥕' },
            { name: '猕猴桃', icon: '🥝' },
            { name: '小米', icon: '🍚' },
            { name: '玉米', icon: '🌽' }
        ],
        redLightFoods: [
            { name: '腌制食品', icon: '🥗' },
            { name: '油炸食品', icon: '🍟' },
            { name: '辛辣刺激食物', icon: '🌶️' },
            { name: '高糖食品', icon: '🍰' },
            { name: '加工肉类', icon: '🌭' },
            { name: '酒精', icon: '🍺' },
            { name: '含亚硝酸盐食品', icon: '🍱' },
            { name: '高盐食品', icon: '🧂' },
            { name: '烟熏烧烤食品', icon: '🍖' },
            { name: '咖啡因饮品', icon: '☕' }
        ],
        recipes: [
            {
                name: '清蒸三文鱼配西兰花',
                image: '食谱图片/肺结节/1.jpeg',
                ingredients: [
                    { name: '三文鱼', icon: '🐟' },
                    { name: '西兰花', icon: '🥦' },
                    { name: '柠檬', icon: '🍋' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '海盐', icon: '🧂' }
                ],
                method: [
                    '三文鱼洗净，用厨房纸巾吸干水分',
                    '西兰花洗净切小朵',
                    '在三文鱼上撒上海盐和柠檬汁，腌制10分钟',
                    '将三文鱼和西兰花放入蒸锅',
                    '大火蒸8-10分钟即可'
                ],
                medicalBasis: '三文鱼富含Omega-3脂肪酸，具有抗炎作用；西兰花含有萝卜硫素，具有抗氧化特性。[中国营养学会]'
            },
         
            {
                name: '百合银耳羹',
                image: '食谱图片/肺结节/2.jpeg',
                ingredients: [
                    { name: '百合', icon: '🌸' },
                    { name: '银耳', icon: '⬜' },
                    { name: '冰糖', icon: '🍬' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '银耳提前泡发，撕成小朵',
                    '百合洗净',
                    '锅中加水，放入银耳煮20分钟',
                    '加入百合和冰糖再煮15分钟至粘稠即可'
                ],
                medicalBasis: '百合具有滋阴润燥、润肺止咳的作用；银耳具有润肺功效，帮助缓解肺部炎症。[家庭医生在线]'
            },
        
            {
                name: '柑橘坚果茶',
                image: '食谱图片/肺结节/3.jpeg',
                ingredients: [
                    { name: '橙子', icon: '🍊' },
                    { name: '柠檬', icon: '🍋' },
                    { name: '核桃', icon: '🥜' },
                    { name: '蜂蜜', icon: '🍯' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '橙子和柠檬切片',
                    '核桃稍微捣碎',
                    '将所有材料放入杯中，加入热水',
                    '浸泡5分钟后加入蜂蜜调味即可'
                ],
                medicalBasis: '柑橘类水果富含维生素C，有助于组织修复；坚果含有健康脂肪。[中国营养学会]'
            },
            {
                name: '红薯糙米碗',
                image: '食谱图片/肺结节/4.jpeg',
                ingredients: [
                    { name: '红薯', icon: '🍠' },
                    { name: '糙米', icon: '🌾' },
                    { name: '西兰花', icon: '🥦' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '海盐', icon: '🧂' }
                ],
                method: [
                    '糙米提前浸泡，煮熟备用',
                    '红薯切块蒸熟',
                    '西兰花焯水',
                    '将所有食材放入碗中，淋上橄榄油，撒上海盐即可'
                ],
                medicalBasis: '红薯富含β-胡萝卜素，支持免疫系统；糙米含有膳食纤维。[中国营养学会]'
            },
           
            {
                name: '藜麦蔬菜粥',
                image: '食谱图片/肺结节/5.jpeg',
                ingredients: [
                    { name: '藜麦', icon: '🌾' },
                    { name: '胡萝卜', icon: '🥕' },
                    { name: '香菇', icon: '🍄' },
                    { name: '菠菜', icon: '🥬' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '藜麦淘洗干净',
                    '胡萝卜切丁，香菇切片，菠菜切段',
                    '锅中加水煮沸，放入藜麦和胡萝卜煮15分钟',
                    '加入香菇和菠菜再煮5分钟',
                    '加入盐和橄榄油调味即可'
                ],
                medicalBasis: '藜麦是完整的植物蛋白来源；多种蔬菜提供丰富的维生素和纤维。[中国营养学会]'
            },
            {
                name: '紫薯坚果粥',
                image: '食谱图片/肺结节/6.jpeg',
                ingredients: [
                    { name: '紫薯', icon: '🍠' },
                    { name: '燕麦', icon: '🌾' },
                    { name: '核桃', icon: '🥜' },
                    { name: '牛奶', icon: '🥛' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '紫薯去皮切块蒸熟',
                    '燕麦淘洗干净',
                    '锅中加水煮沸，放入燕麦煮10分钟',
                    '加入紫薯和牛奶再煮5分钟',
                    '撒上核桃碎即可'
                ],
                medicalBasis: '紫薯富含花青素等抗氧化物质；燕麦和坚果提供膳食纤维和健康脂肪。[中国营养学会]'
            },
         
            
            {
                name: '姜黄蔬菜汤',
                image: '食谱图片/肺结节/7.jpeg',
                ingredients: [
                    { name: '西兰花', icon: '🥦' },
                    { name: '胡萝卜', icon: '🥕' },
                    { name: '洋葱', icon: '🧅' },
                    { name: '姜黄粉', icon: '🌶️' },
                    { name: '黑胡椒粉', icon: '🌶️' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '盐', icon: '🧂' },
                    { name: '水', icon: '💧' }
                ],
                method: [
                    '西兰花切小朵，胡萝卜切片，洋葱切丝',
                    '热锅加入橄榄油，爆香洋葱丝',
                    '加入胡萝卜翻炒片刻',
                    '加入适量水煮沸，放入西兰花和姜黄粉和黑胡椒粉',
                    '转小火煮15分钟',
                    '加盐调味即可'
                ],
                medicalBasis: '姜黄具有抗炎和抗氧化作用，有助于改善肺部微环境；多种蔬菜提供丰富的维生素和纤维。[姜黄素研究文献]'
            },
            {
                name: '清炒时蔬',
                image: '食谱图片/肺结节/8.jpeg',
                ingredients: [
                    { name: '西兰花', icon: '🥦' },
                    { name: '胡萝卜', icon: '🥕' },
                    { name: '彩椒', icon: '🫑' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '西兰花切小朵，胡萝卜切片，彩椒切丝',
                    '蔬菜分别焯水',
                    '热锅加入橄榄油',
                    '加入所有蔬菜快速翻炒',
                    '加盐调味即可'
                ],
                medicalBasis: '多种蔬菜提供丰富的维生素、矿物质和抗氧化剂，有助于肺部健康。[中国营养学会]'
            },
        ]
    },
    // 关节强韧类别
    'osteoarthritis': {
        title: '骨关节炎建议',
        diet: [
            '增加富含Omega-3脂肪酸的食物',
            '选择抗炎食物',
            '补充维生素D和钙',
            '控制体重'
        ],
        recipes: [
            
            {
                name: '黑豆蔬菜汤',
                image: 'https://images.unsplash.com/photo-1512054589108-9a64e3a8369d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                ingredients: [
                    { name: '黑豆', icon: '🌱' },
                    { name: '胡萝卜', icon: '🥕' },
                    { name: '洋葱', icon: '🧅' },
                    { name: '西红柿', icon: '🍅' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '黑豆提前浸泡并煮熟',
                    '胡萝卜、洋葱、西红柿切丁',
                    '锅中加水，放入所有蔬菜煮至软烂',
                    '加入煮熟的黑豆，再煮5分钟',
                    '加盐调味即可'
                ],
                medicalBasis: '黑豆富含植物蛋白和纤维，有助于控制血糖，蔬菜提供丰富的维生素。[美国糖尿病协会]'
            },
            {
                name: '蒸南瓜',
                image: 'https://images.unsplash.com/photo-1512054589108-9a64e3a8369d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                ingredients: [
                    { name: '南瓜', icon: '🎃' },
                    { name: '肉桂粉', icon: '🌶️' }
                ],
                method: [
                    '南瓜去皮切块，放入蒸锅',
                    '大火蒸15分钟至软烂',
                    '取出后撒上少量肉桂粉即可'
                ],
                medicalBasis: '南瓜富含β-胡萝卜素和膳食纤维，肉桂有助于血糖控制，蒸制方式保留营养。[美国糖尿病协会]'
            },
            {
                name: '奇亚籽酸奶',
                image: 'https://images.unsplash.com/photo-1547037382-08c4d1e18e90?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                ingredients: [
                    { name: '奇亚籽', icon: '🌱' },
                    { name: '无糖酸奶', icon: '🥛' },
                    { name: '蓝莓', icon: '🫐' }
                ],
                method: [
                    '奇亚籽与无糖酸奶混合，冷藏2小时',
                    '食用前加入蓝莓即可'
                ],
                medicalBasis: '奇亚籽富含纤维和Omega-3脂肪酸，无糖酸奶提供蛋白质，有助于血糖控制。[美国糖尿病协会]'
            },
            {
                name: '清蒸三文鱼配芦笋',
                image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                ingredients: [
                    { name: '三文鱼', icon: '🐟' },
                    { name: '芦笋', icon: '🥬' },
                    { name: '柠檬汁', icon: '🍋' },
                    { name: '盐', icon: '🧂' }
                ],
                method: [
                    '三文鱼洗净，芦笋切段',
                    '三文鱼和芦笋放入蒸锅，撒上盐',
                    '水开后蒸10分钟',
                    '出锅后淋上柠檬汁即可'
                ],
                medicalBasis: '三文鱼富含Omega-3脂肪酸，芦笋富含纤维，蒸制方式健康。[美国糖尿病协会]'
            },
            {
                name: '紫薯燕麦饼',
                image: 'https://images.unsplash.com/photo-1512054589108-9a64e3a8369d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                ingredients: [
                    { name: '紫薯', icon: '🍠' },
                    { name: '燕麦片', icon: '🌾' },
                    { name: '鸡蛋', icon: '🥚' }
                ],
                method: [
                    '紫薯蒸熟后压成泥',
                    '加入燕麦片和鸡蛋拌匀',
                    '平底锅刷少量橄榄油，将混合物压成小饼状煎熟'
                ],
                medicalBasis: '紫薯富含膳食纤维，燕麦提供可溶性纤维，有助于血糖控制。[美国糖尿病协会]'
            },
            {
                name: '黄瓜坚果沙拉',
                image: 'https://images.unsplash.com/photo-1512054589108-9a64e3a8369d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                ingredients: [
                    { name: '黄瓜', icon: '🥒' },
                    { name: '混合坚果', icon: '🥜' },
                    { name: '薄荷叶', icon: '🌿' },
                    { name: '橄榄油', icon: '🫒' },
                    { name: '柠檬汁', icon: '🍋' }
                ],
                method: [
                    '黄瓜切片，混合坚果切碎',
                    '将所有食材混合，加入橄榄油和柠檬汁调味',
                    '拌匀后即可食用'
                ],
                medicalBasis: '黄瓜水分高热量低，坚果提供健康脂肪和蛋白质，有助于血糖控制。[美国糖尿病协会]'
            }
        ],
        exercise: [
            '进行低冲击运动',
            '如游泳、骑自行车',
            '适当进行力量训练',
            '避免过度使用关节'
        ],
        lifestyle: [
            '保护关节避免受伤',
            '合理安排休息',
            '控制体重',
            '注意关节保暖'
        ],
        greenLightFoods: [
            { name: '深海鱼', icon: '🐟' },
            { name: '绿叶蔬菜', icon: '🥬' },
            { name: '姜黄', icon: '🌶️' },
            { name: '西兰花', icon: '🥦' },
            { name: '绿茶', icon: '🍵' },
            { name: '坚果', icon: '🥜' },
            { name: '橄榄油', icon: '🫒' },
            { name: '柑橘类水果', icon: '🍊' },
            { name: '红薯', icon: '🍠' },
            { name: '大蒜', icon: '🧄' },
            { name: '菌菇', icon: '🍄' }
        ],
        yellowLightFoods: [
            { name: '瘦肉', icon: '🥩' },
            { name: '鸡蛋', icon: '🥚' },
            { name: '全谷物', icon: '🌾' },
            { name: '脱脂乳制品', icon: '🥛' },
            { name: '苹果', icon: '🍎' },
            { name: '酸奶', icon: '🥛' },
            { name: '猕猴桃', icon: '🥝' },
            { name: '胡萝卜', icon: '🥕' },
            { name: '糙米', icon: '🍚' },
            { name: '豆腐', icon: '⬜' }
        ],
        redLightFoods: [
            { name: '油炸食品', icon: '🍟' },
            { name: '加工肉类', icon: '🌭' },
            { name: '糕点', icon: '🍰' },
            { name: '含糖饮料', icon: '🥤' },
            { name: '反式脂肪', icon: '🥫' },
            { name: '高盐食品', icon: '🧂' },
            { name: '酒精', icon: '🍺' },
            { name: '精制碳水化合物', icon: '🍞' },
            { name: '快餐食品', icon: '🍔' },
            { name: '奶酪', icon: '🧀' }
        ]
    },
    
};