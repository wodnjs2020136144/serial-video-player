# serial-video-player

충청남도교육청 과학교육원 유아과학관의 **미각 체험 프로그램**을 위한 Electron 기반 영상 재생 키오스크입니다. 시리얼 장치에서 전달되는 신호를 구분해, 그에 대응하는 맛(짠맛/신맛/단맛/쓴맛) 안내 영상을 전체화면으로 재생합니다.

## 동작 방식

```
[시리얼 장치] → [시리얼→TCP 브리지 서버(별도)] → TCP:20000
    → Electron main 프로세스 → IPC → preload → renderer(재생 로직)
```

- 시리얼 신호는 별도의 브리지 서버가 받아 로컬 TCP(`127.0.0.1:20000`)로 중계합니다.
- Electron 앱은 이 TCP 스트림을 구독해 신호를 받고, `config/mapping.json`에 정의된 매핑에 따라 해당 영상을 재생합니다.
- 영상 재생이 끝나면 자동으로 대기 이미지 화면으로 복귀합니다.
- 재생 중 들어오는 중복 신호는 무시해 오작동을 방지합니다.

## 프로젝트 구조

```
main.js              # Electron main 프로세스 (창 생성, TCP 소켓 연결, IPC 전달)
preload.js           # contextBridge로 렌더러에 최소 API 노출
renderer/
  index.html          # 대기 이미지 / 비디오 엘리먼트
  renderer.js          # 신호 → 매핑 조회 → 영상 재생 로직
config/
  mapping.json          # 신호 코드 ↔ 맛 ↔ 영상 파일 매핑 설정
assets/
  video/                 # 재생할 영상 파일 (저장소에는 미포함)
  img/                    # 대기 이미지 등 (저장소에는 미포함)
```

## 설정 (`config/mapping.json`)

신호 코드, 맛 이름, 영상 파일명 매핑을 코드 수정 없이 이 파일만으로 관리합니다.

```json
{
  "signals": { "1": "salty", "2": "bitter", "3": "sour", "4": "sweet" },
  "videos": {
    "salty": "salty.mp4",
    "bitter": "bitter.mp4",
    "sour": "sour.mp4",
    "sweet": "sweet.mp4"
  },
  "standbyImage": "standby.jpg"
}
```

새 신호나 영상을 추가/변경할 때는 이 파일만 수정하면 됩니다.

## 실행

```bash
npm install
npm start
```

TCP:20000으로 신호를 보내는 시리얼→TCP 브리지 서버가 먼저 실행되어 있어야 합니다.

## 빌드 (Windows portable)

```bash
npm run dist
```

`electron-builder`로 Windows portable 실행 파일을 생성합니다. `config/`는 exe 옆에 함께 배치되며(`extraResources`), `assets/video`, `assets/img`는 빌드에 포함되지 않으므로 배포 시 exe 옆 폴더에 별도로 넣어야 합니다.

## 기술 스택

- Electron 37
- Node.js `net` 모듈 (TCP 클라이언트)
- `serialport` (브리지 관련 의존성)
