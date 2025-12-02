// 课件数据
const courses = [
    {
        id: 1,
        title: "买暖和的衣服",
        description: "学习购物对话，掌握关于购买冬衣的词汇和表达方式。适合所有水平的学习者。",
        category: "日常生活",
        lessons: 11,
        difficulty: "基础",
        icon: "🧥",
        filename: "courses/clothing/buywarmclothes.html",
        color: "#FF6B6B"
    },
    {
        id: 2,
        title: "打车",
        description: "",
        category: "日常生活",
        lessons: 8,
        difficulty: "基础",
        icon: "🚕",
        filename: "courses/dache/dache.html",
        color: "#4ECDC4"
    },
    {
        id: 3,
        title: "问路与方向",
        description: "学习如何询问和指路，掌握方位词和地点表达。旅行必备技能。",
        category: "旅行交流",
        lessons: 7,
        difficulty: "基础",
        icon: "🗺️",
        filename: "courses/directions.html",
        color: "#45B7D1"
    },
    {
        id: 4,
        title: "旅行与交通",
        description: "学习旅行中常用中文，掌握交通方式和购票表达。涵盖飞机、火车、公交等。",
        category: "旅行交流",
        lessons: 9,
        difficulty: "基础",
        icon: "✈️",
        filename: "courses/travel.html",
        color: "#96CEB4"
    },
    {
        id: 5,
        title: "工作面试",
        description: "学习工作面试常用表达，掌握职业词汇和自我介绍。适合求职者学习。",
        category: "工作商务",
        lessons: 10,
        difficulty: "进阶",
        icon: "💼",
        filename: "courses/interview.html",
        color: "#FFEAA7"
    },
    {
        id: 6,
        title: "商务谈判",
        description: "学习商务场合的中文表达，掌握谈判技巧和礼仪。专业商务用语教学。",
        category: "工作商务",
        lessons: 9,
        difficulty: "进阶",
        icon: "🤝",
        filename: "courses/business.html",
        color: "#DDA0DD"
    },
    {
        id: 7,
        title: "医疗与健康",
        description: "学习看病就医的中文表达，掌握身体部位和症状词汇。健康主题必备。",
        category: "健康医疗",
        lessons: 8,
        difficulty: "中等",
        icon: "🏥",
        filename: "courses/medical.html",
        color: "#98D8C8"
    },
    {
        id: 8,
        title: "租房与住房",
        description: "学习租房相关对话，掌握房屋描述和合同词汇。留学生活实用技能。",
        category: "日常生活",
        lessons: 7,
        difficulty: "中等",
        icon: "🏠",
        filename: "courses/housing.html",
        color: "#F7DC6F"
    },
    {
        id: 9,
        title: "中国成语故事",
        description: "通过成语故事学习中文表达，了解中国文化内涵。文化学习与语言结合。",
        category: "文化学习",
        lessons: 15,
        difficulty: "进阶",
        icon: "📖",
        filename: "courses/idioms.html",
        color: "#BB8FCE"
    },
    {
        id: 10,
        title: "中国节日文化",
        description: "了解中国主要节日，学习相关文化背景和词汇。传统与现代节日全覆盖。",
        category: "文化学习",
        lessons: 12,
        difficulty: "中等",
        icon: "🎉",
        filename: "courses/festivals.html",
        color: "#F1948A"
    }
];

// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    const coursesGrid = document.getElementById('coursesGrid');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const resetSearchBtn = document.getElementById('resetSearch');
    const emptyState = document.getElementById('emptyState');
    const totalCourses = document.getElementById('totalCourses');
    const totalLessons = document.getElementById('totalLessons');
    const visibleCourses = document.getElementById('visibleCourses');
    
    let currentSearch = '';
    
    // 更新统计信息
    function updateStats(filteredCourses) {
        totalCourses.textContent = courses.length;
        
        const totalLessonCount = courses.reduce((sum, course) => sum + course.lessons, 0);
        totalLessons.textContent = totalLessonCount;
        
        visibleCourses.textContent = filteredCourses.length;
    }
    
    // 渲染课件卡片
    function renderCourses(coursesToRender) {
        // 清空现有内容
        coursesGrid.innerHTML = '';
        
        // 显示/隐藏空状态
        if (coursesToRender.length === 0) {
            emptyState.style.display = 'block';
        } else {
            emptyState.style.display = 'none';
        }
        
        // 渲染课件卡片
        coursesToRender.forEach((course, index) => {
            const courseCard = document.createElement('div');
            courseCard.className = 'course-card';
            
            // 设置动画延迟
            courseCard.style.animationDelay = `${index * 0.05}s`;
            
            courseCard.innerHTML = `
                <div class="course-image" style="background: linear-gradient(135deg, ${course.color}, ${darkenColor(course.color, 20)})">
                    ${course.icon}
                </div>
                <div class="course-content">
                    <h3 class="course-title">${course.title}</h3>
                    <p class="course-description">${course.description}</p>
                    <div class="course-footer">
                        <div class="course-info">
                            <span>${course.category}</span>
                            <span>•</span>
                            <span>${course.difficulty}</span>
                        </div>
                        <span class="course-lessons">${course.lessons}课</span>
                    </div>
                    <a href="${course.filename}" class="course-action">开始学习 →</a>
                </div>
            `;
            
            // 添加点击事件（整个卡片可点击）
            courseCard.addEventListener('click', function(e) {
                // 如果点击的不是链接本身，则跳转
                if (!e.target.closest('.course-action')) {
                    window.location.href = course.filename;
                }
            });
            
            coursesGrid.appendChild(courseCard);
        });
        
        // 更新统计信息
        updateStats(coursesToRender);
    }
    
    // 颜色辅助函数
    function darkenColor(color, percent) {
        const num = parseInt(color.replace("#", ""), 16);
        const amt = Math.round(2.55 * percent);
        const R = (num >> 16) - amt;
        const G = (num >> 8 & 0x00FF) - amt;
        const B = (num & 0x0000FF) - amt;
        return "#" + (
            0x1000000 +
            (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
            (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
            (B < 255 ? B < 1 ? 0 : B : 255)
        ).toString(16).slice(1);
    }
    
    // 搜索功能
    function filterCourses() {
        currentSearch = searchInput.value.toLowerCase().trim();
        
        const filteredCourses = courses.filter(course => {
            if (!currentSearch) return true;
            
            return (
                course.title.toLowerCase().includes(currentSearch) ||
                course.description.toLowerCase().includes(currentSearch) ||
                course.category.toLowerCase().includes(currentSearch) ||
                course.difficulty.toLowerCase().includes(currentSearch)
            );
        });
        
        renderCourses(filteredCourses);
    }
    
    // 初始化渲染
    renderCourses(courses);
    
    // 搜索事件监听
    searchInput.addEventListener('input', filterCourses);
    
    searchBtn.addEventListener('click', filterCourses);
    
    // 搜索框回车键搜索
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            filterCourses();
        }
    });
    
    // 重置搜索
    if (resetSearchBtn) {
        resetSearchBtn.addEventListener('click', function() {
            searchInput.value = '';
            filterCourses();
        });
    }
    
    // 添加一些交互效果
    const courseCards = document.querySelectorAll('.course-card');
    courseCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // 键盘快捷键
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + F 聚焦搜索框
        if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
            e.preventDefault();
            searchInput.focus();
        }
        
        // Esc 清空搜索框
        if (e.key === 'Escape' && document.activeElement === searchInput) {
            searchInput.value = '';
            filterCourses();
        }
    });
});