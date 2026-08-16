# DroneHacks Mission Control 🚁

> A personalized 12-week preparation OS for Stanford Horizons DroneHacks 2026.

**Live demo:** https://dronehacks-mission-control.wangshiyue1128.chatgpt.site

DroneHacks Mission Control turns robotics preparation into an evidence-backed mission plan. It is designed for a backend and AI systems engineer transitioning into autonomy software, perception integration, and flight safety.

## What it does

- Breaks preparation into four phases from August to November
- Tracks ROS 2, PX4, MAVSDK, perception, planning, and systems skills
- Provides weekly tasks with time estimates and concrete proof requirements
- Saves checklist progress locally in the browser
- Includes a lightweight focus-session and learning-note interface
- Defines a clear hackathon role: **Autonomy Software / Integration / Safety**
- Adapts responsively to desktop and mobile screens

## Roadmap

| Phase | Focus | Exit criterion |
| --- | --- | --- |
| August | Flight-stack mental model, Linux, Python/C++ bridge | Explain and diagram the full autonomy stack |
| September | ROS 2, PX4 SITL, MAVSDK, OpenCV | Complete a safe autonomous mission in simulation |
| October | Depth, VIO, planning, failure recovery | Handle a GPS-denied failure gracefully |
| November | Team roles, demo story, mentor networking | Ship a memorable end-to-end system at Stanford |

## Tech stack

- React 19
- Next.js-compatible App Router
- TypeScript
- Vinext + Vite
- Tailwind CSS 4
- Cloudflare Worker-compatible production build
- Browser `localStorage` for device-local progress

## Run locally

### Requirements

- Node.js 22.13 or newer
- npm

```bash
git clone https://github.com/YOUR_USERNAME/dronehacks-mission-control.git
cd dronehacks-mission-control
npm install
npm run dev
```

Open the local address printed in your terminal.

### Production build

```bash
npm run build
npm run start
```

## Main files

```text
app/
├── page.tsx       # Dashboard content and interactions
├── globals.css    # Responsive visual system
└── layout.tsx     # Page metadata and root layout
```

## GitHub upload

Create an empty repository named `dronehacks-mission-control`, then run:

```bash
git init
git add .
git commit -m "Launch DroneHacks Mission Control"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/dronehacks-mission-control.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username. For this project, that can be `Cyberchopin`.

## 中文说明

这是一个为 Stanford Horizons DroneHacks 2026 准备的个人训练控制台。它不是普通打卡页面，而是把 ROS 2、PX4、MAVSDK、计算机视觉、路径规划、系统集成和现场组队拆成可验收的十二周任务。

每项任务要求留下代码、架构图、飞行日志、录屏或复盘等证据，方便后续整理成 GitHub、简历和面试材料。

## License

MIT
