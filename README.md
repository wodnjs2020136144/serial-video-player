# 미각체험 키오스크

전시물에서 신호가 오면 그 맛에 맞는 영상을 전체 화면으로 틉니다. 원본 소스가 없던 10년 된 Flash 전시물을 새로 만든 것입니다.

충청남도교육청 과학교육원 장기현장실습 · 혼자 · 2025.07 – 2025.08 · [포트폴리오에서 보기](https://hwangjaewon.vercel.app/work/taste-kiosk/)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/architecture-dark.png">
  <img src="docs/architecture.png" alt="전시물의 시리얼 신호가 TCP 브리지를 거쳐 Electron 화면으로 가고, 설정 파일에 적힌 영상이 나오는 구조">
</picture>

## 동작

- 영상이 나오는 동안 들어온 신호는 무시하고, 끝나면 대기 화면으로 돌아갑니다.
- 신호와 영상의 연결은 `config/mapping.json`에 있습니다. 코드를 고치거나 다시 빌드하지 않고 바꿀 수 있습니다.

```json
{
  "signals": { "1": "salty", "2": "bitter", "3": "sour", "4": "sweet" },
  "videos": { "salty": "salty.mp4", "bitter": "bitter.mp4", "sour": "sour.mp4", "sweet": "sweet.mp4" }
}
```

## 실행

Node.js 22 또는 24가 필요합니다. Node.js 26에서는 Electron이 설치되지 않습니다.

```bash
npm ci
npm start        # 전체 화면으로 열립니다
npm run dist     # Windows 실행 파일 만들기
```

- 시작하기 전에 `127.0.0.1:20000`으로 신호를 보내는 TCP 브리지가 켜져 있어야 합니다. 브리지는 이 저장소에 없습니다.
- 영상은 저장소에 없습니다. `assets/video/`에 넣고, 배포할 때는 실행 파일 옆에 둡니다.

## 한계

- 브리지 연결이 끊기면 다시 연결하지 않습니다.
- 바꾼 뒤 오작동이 얼마나 줄었는지 재지 않았습니다.
