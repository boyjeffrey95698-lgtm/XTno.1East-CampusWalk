# 新泰一中东校 Campus Walk

在浏览器里从校门出发，走过红旗广场，穿过教学楼的两座内院，或切换第一人称、第三人称和航拍视角俯瞰校园。V25 新增可操控的学生角色、行走与奔跑动作和脚步声；支持电脑和手机，可切换昼夜、晴天、雨天和雪天。

![第三人称校园漫游](preview/third.png)

## 开始漫游

**[下载 V25 离线网页版](https://github.com/boyjeffrey95698-lgtm/XTno.1East-CampusWalk/raw/refs/heads/main/Xintai_Walk.html)**

电脑上保存后用支持 WebGL 2 的 Chrome 或 Edge 打开。网页已内嵌场景资源，只需下载这一个文件。首次加载时请稍等。

手机建议横屏，用左侧摇杆移动，滑动画面转向，点左上角地图选择传送位置。若手机无法直接打开本地网页，可下载整个项目，在同一局域网的电脑上运行 `python source/phone.py`，用手机浏览器打开终端显示的地址。

| 行走 | 奔跑 |
| --- | --- |
| ![行走](preview/walk.png) | ![奔跑](preview/run.png) |
| **学生角色** | **科研楼铭文** |
| ![学生角色](preview/student.png) | ![科研楼铭文](preview/inscription.png) |

## 电脑操作

| 按键 | 功能 |
| --- | --- |
| WASD / Shift / 空格 | 移动、加速、跳跃 |
| 点击场景 / Esc | 鼠标转向、释放鼠标 |
| V / F | 切换第一和第三人称、原地切换航拍 |
| E / Q | 航拍上升、下降 |
| M / R | 打开地图传送、返回校门内路 |
| N / 1 / 2 / 3 | 切换昼夜、晴天、雨天、雪天 |
| U / Tab | 声音开关、更多选项 |

## 模型和开发

- `Xintai_East_v25.blend` 为可编辑的 Blender 场景，`Xintai_East_v25.glb` 为导出的三维模型，`Student.glb` 为学生角色模型。
- `source/` 包含场景生成脚本、漫游控制、学生角色动作、脚步声、天气效果和纹理。
- 安装 Node.js、npm 和 Python 3，在项目根目录运行 `npm install`，再运行 `npm test` 检查路线、飞行、国旗动画、地面与步态。
- 修改 GLB 后运行 `npm run bake` 更新烘焙数据。运行 `npm run build` 重新生成离线网页。

本项目根据校园照片和反馈制作，建筑尺寸、道路和景观为近似还原，仅供虚拟漫游体验。第三方资源见 [Three.js 许可](THREE-LICENSE.txt) 和 [纹理来源](source/textures/SOURCES.txt)。

---

## 声明

本项目为个人兴趣与学习交流用途的非官方作品，与学校官方无关，不代表学校立场。项目中的校园名称、建筑与场景仅用于虚拟漫游展示，为根据公开照片和个人记忆制作的近似还原，仅供学习交流使用，不用于任何商业用途。如项目内容不慎侵犯到任何一方的合法权益，请联系作者处理，相关内容的争议与责任均与作者及学校无关。

**联系方式：** xue9qvq@muse.ai · boyjeffrey95698@gmail.com
