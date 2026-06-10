const modules = {
  teacher: [
    {
      title: "教学资料管理",
      desc: "上传课件、教案、章节讲义、工艺规程样例、课堂视频与拓展阅读。",
      folder: "教师入口/教学资料管理",
      tags: ["资料发布", "版本管理", "AI 摘要"],
      files: ["第03章_金属切削基础.pptx", "车削加工工艺卡模板.docx", "课堂演示视频目录.xlsx"],
      ai: "自动提取课件知识点，生成课堂提问、章节导学和学生预习清单。"
    },
    {
      title: "批改作业区",
      desc: "集中查看学生提交内容，支持按题目、班级、章节和截止时间筛选。",
      folder: "教师入口/批改作业区",
      tags: ["智能初评", "批注", "查重"],
      files: ["作业2_定位基准选择_待批改.zip", "评分细则_机械加工精度.xlsx", "AI初评结果.json"],
      ai: "依据教师评分标准给出初步评分、错误定位、相似答案提醒和反馈建议。"
    },
    {
      title: "评阅成绩及显示区",
      desc: "汇总平时成绩、实验成绩、作业成绩、测验成绩与综合表现。",
      folder: "教师入口/评阅成绩及显示区",
      tags: ["成绩册", "学习预警", "可视化"],
      files: ["2026春_机制基础_成绩册.xlsx", "班级学习预警报告.pdf", "成绩发布记录.csv"],
      ai: "识别知识薄弱点和异常成绩波动，生成面向班级与个人的改进建议。"
    },
    {
      title: "课堂互动控制台",
      desc: "发布签到、投票、随堂测验、抢答和课堂即时问题。",
      folder: "教师入口/课堂互动控制台",
      tags: ["随堂测", "投票", "数据回收"],
      files: ["第05周_随堂测题库.xlsx", "课堂投票统计.pdf", "签到记录.csv"],
      ai: "根据实时答题情况推荐补充讲解点，并生成下一节课复习题。"
    },
    {
      title: "教学问题建议区",
      desc: "接收学生对课程节奏、实验安排、资料质量和平台体验的建议。",
      folder: "教师入口/教学问题建议区",
      tags: ["建议收集", "分类", "闭环处理"],
      files: ["学生建议汇总.xlsx", "问题处理台账.docx", "课程改进方案.pdf"],
      ai: "自动聚类高频问题，区分紧急问题、内容问题和管理问题。"
    },
    {
      title: "AI 课程建设助手",
      desc: "辅助生成案例、题库、实验指导、项目任务书和课程达成度分析。",
      folder: "教师入口/AI课程建设助手",
      tags: ["题库生成", "案例库", "质量分析"],
      files: ["工艺路线设计案例库.docx", "章节题库草稿.xlsx", "课程目标达成分析.pptx"],
      ai: "基于课程目标、毕业要求和学生表现，辅助迭代教学内容。"
    }
  ],
  student: [
    {
      title: "学生答疑区",
      desc: "围绕切削原理、机床夹具、加工精度、工艺规程等知识点提问。",
      folder: "学生入口/学生答疑区",
      tags: ["AI 答疑", "教师追答", "知识追踪"],
      files: ["我的问题记录.md", "教师答复附件.pdf", "AI答疑引用资料.txt"],
      ai: "优先引用课程资料回答，并把未解决问题推送给任课教师。"
    },
    {
      title: "提交作业区",
      desc: "按任务提交文档、图片、实验数据、CAD 文件和工艺分析报告。",
      folder: "学生入口/提交作业区",
      tags: ["截止提醒", "多格式", "提交回执"],
      files: ["作业3_箱体零件工艺分析.docx", "夹具草图.png", "提交回执.pdf"],
      ai: "提交前检查格式、缺项、引用规范和明显计算错误。"
    },
    {
      title: "成绩与反馈",
      desc: "查看作业批注、测验得分、学习建议和教师综合评价。",
      folder: "学生入口/成绩与反馈",
      tags: ["成绩查看", "错因分析", "提升建议"],
      files: ["个人成绩单.pdf", "作业批注汇总.docx", "知识薄弱点报告.pdf"],
      ai: "把批注转化为复习清单，推荐对应资料和练习题。"
    },
    {
      title: "自主学习资料夹",
      desc: "收藏课件、实验指导、加工视频、错题和个人学习笔记。",
      folder: "学生入口/自主学习资料夹",
      tags: ["收藏", "笔记", "复习"],
      files: ["我的机械加工笔记.md", "收藏课件清单.xlsx", "错题本.docx"],
      ai: "根据学习进度生成个性化复习路径和章节知识图谱。"
    }
  ],
  resources: [
    {
      title: "课程课件文件夹",
      desc: "按绪论、成形方法、切削加工、工艺规程、装配工艺等章节存放。",
      folder: "教学资料区/课程课件",
      tags: ["PPT", "讲义", "章节"],
      files: ["01_机械制造概述.pptx", "04_机械加工质量.pdf", "07_装配工艺基础.pptx"],
      ai: "自动生成每章关键词、预习问题和课后练习建议。"
    },
    {
      title: "实验与实训文件夹",
      desc: "存放实验指导书、设备操作规程、安全规范和实验报告模板。",
      folder: "教学资料区/实验与实训",
      tags: ["实验指导", "安全", "模板"],
      files: ["车床操作安全规范.pdf", "表面粗糙度测量实验.docx", "实验报告模板.docx"],
      ai: "把实验步骤拆解为可检查清单，并提示常见操作风险。"
    },
    {
      title: "制造案例库",
      desc: "收录轴类、套类、箱体类、齿轮类零件的工艺路线与案例。",
      folder: "教学资料区/制造案例库",
      tags: ["工艺路线", "零件案例", "视频"],
      files: ["轴类零件加工路线案例.pdf", "箱体零件定位夹紧分析.pptx", "加工过程视频索引.xlsx"],
      ai: "对案例进行工序、定位基准、设备选择和质量控制点解析。"
    },
    {
      title: "AI 学习资源区",
      desc: "提供智能题库、知识图谱、术语库、课程问答库和学习报告模板。",
      folder: "教学资料区/AI学习资源",
      tags: ["知识图谱", "题库", "术语库"],
      files: ["课程知识图谱.json", "机械制造术语库.xlsx", "智能题库.csv"],
      ai: "为答疑、测验和个性化学习推荐提供统一知识底座。"
    }
  ],
  interaction: [
    {
      title: "互动交流区",
      desc: "支持班级讨论、小组项目协作、教师公告和学习经验分享。",
      folder: "互动交流区/课程讨论",
      tags: ["讨论", "小组", "公告"],
      files: ["第06周讨论纪要.md", "小组项目分工表.xlsx", "教师公告归档.pdf"],
      ai: "总结讨论要点，识别待教师回应的问题并生成会议纪要。"
    },
    {
      title: "疑问咨询区",
      desc: "处理选课、实验预约、设备使用、考试安排等课程事务咨询。",
      folder: "互动交流区/疑问咨询区",
      tags: ["事务咨询", "预约", "FAQ"],
      files: ["常见事务问答.docx", "实验预约记录.xlsx", "咨询处理记录.csv"],
      ai: "自动匹配常见问答，复杂事务转交教师或助教。"
    },
    {
      title: "教学评价区",
      desc: "开展期中、期末、实验环节和单元教学评价，形成改进报告。",
      folder: "互动交流区/教学评价区",
      tags: ["评价问卷", "匿名反馈", "分析报告"],
      files: ["期中教学评价问卷.xlsx", "评价分析报告.pdf", "改进措施清单.docx"],
      ai: "对开放式评价做情感倾向、主题聚类和改进优先级分析。"
    },
    {
      title: "教学问题建议区",
      desc: "学生提交对教学内容、案例选择、作业难度和平台功能的建议。",
      folder: "互动交流区/教学问题建议区",
      tags: ["建议", "投票", "处理状态"],
      files: ["建议列表.csv", "建议投票统计.xlsx", "采纳反馈.pdf"],
      ai: "合并相似建议，追踪采纳状态，辅助教师形成反馈闭环。"
    }
  ]
};

const views = [...document.querySelectorAll(".view")];
const drawer = document.querySelector(".drawer");
const drawerTitle = document.querySelector("#drawerTitle");
const drawerDesc = document.querySelector("#drawerDesc");
const folderPath = document.querySelector("#folderPath");
const fileList = document.querySelector("#fileList");
const aiHint = document.querySelector("#aiHint");

function renderModules() {
  document.querySelectorAll("[data-group]").forEach((container) => {
    const group = container.dataset.group;
    container.innerHTML = modules[group]
      .map((item, index) => `
        <button class="module-card" type="button" data-group="${group}" data-index="${index}">
          <span class="icon">${item.title.slice(0, 1)}</span>
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
          <span class="meta">${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</span>
        </button>
      `)
      .join("");
  });
}

function showView() {
  const id = location.hash.replace("#", "") || "home";
  views.forEach((view) => view.classList.toggle("active", view.id === id));
  if (!document.getElementById(id)) {
    location.hash = "home";
  }
}

function openDrawer(item) {
  drawerTitle.textContent = item.title;
  drawerDesc.textContent = item.desc;
  folderPath.textContent = item.folder;
  aiHint.textContent = item.ai;
  fileList.innerHTML = item.files
    .map((file) => `<li><span>${file}</span><b>已归档</b></li>`)
    .join("");
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeDrawer() {
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
}

renderModules();
showView();

window.addEventListener("hashchange", showView);

document.addEventListener("click", (event) => {
  const card = event.target.closest(".module-card");
  if (card) {
    openDrawer(modules[card.dataset.group][Number(card.dataset.index)]);
  }

  if (event.target.matches(".close") || event.target === drawer) {
    closeDrawer();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeDrawer();
  }
});
