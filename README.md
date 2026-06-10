# Emoji English Mobile Demo v2

휴대폰/태블릿 브라우저에서 바로 시연할 수 있는 영어 학습 앱 구조 데모입니다.

## v2 수정 반영

- 각 Step 화면은 다음 화면으로 직접 이동하지 않고, Step 완료 신호만 저장합니다.
- 실제 이동은 플레이어 하단의 공통 CTA가 담당합니다.
- Step 내용 완료 전에는 공통 하단 버튼이 비활성화됩니다.
- 마지막 Step 완료 후에는 다음 단원으로 이동합니다.
- 마스터 모드가 추가되었습니다. 추후 비밀번호 접근 영역으로 확장할 수 있습니다.
- 학생별/단원별/Step별 학습 흔적을 localStorage에 저장하고 선생님 검토 화면에서 보여줍니다.
- 버튼과 카드 UI를 태블릿 시연용에 맞게 더 넓고 상용 앱 스타일로 다듬었습니다.

## 포함 기능

- 단원 선택: `manifest.json` 기반
- Step Player: JSON의 `steps` 배열 순서대로 진행
- 공통 하단 CTA: 완료 조건 충족 후 활성화
- 단어 이모티콘 만화
- GPT Voice 설명 연결 Gateway: 프롬프트 복사 + ChatGPT 새 탭 열기
- 비슷한 단어 카드 고르기
- 지문 쉐도잉 시뮬레이션
- 지문 간단 질문
- 청크별 해석 + Voice 연결 시뮬레이션
- 전체 구조도
- 현재 단원 JSON + progress/trace contract 확인
- 마스터 모드 학습 흔적 검토

## 실행 방법

### 휴대폰에서 시연

1. 이 폴더를 GitHub Pages, Netlify, Vercel 같은 정적 호스팅에 올립니다.
2. 생성된 URL을 휴대폰/태블릿에서 엽니다.
3. Chrome/Android 또는 Safari/iOS에서 홈 화면에 추가하면 앱처럼 시연할 수 있습니다.

### 로컬 서버로 실행

```bash
python3 -m http.server 8080
```

브라우저에서 다음 주소로 접속합니다.

```text
http://localhost:8080
```

같은 와이파이에 연결된 휴대폰에서 접속하려면 PC의 내부 IP를 사용합니다.

```text
http://<PC_IP>:8080
```

## Android 앱으로 옮길 때 매핑

```text
index.html/app.js demo       → Android Compose UI
manifest.json                → LessonManifest
lessons/*.json               → Android assets/lessons/*.json
state.currentStepIndex       → LessonPlayerViewModel.currentStepIndex
state.results                → ProgressRepository
state.traces                 → TraceRepository / TeacherReviewRepository
renderStep()                 → StepRenderer Composable
CommonBottomCta              → LessonPlayerScreen 공통 하단 CTA
renderWordComic()            → WordComicScreen
renderVoiceExplain()         → VoiceExplainScreen + VoiceGateway
renderSimilarCard()          → SimilarWordCardScreen
renderShadowing()            → ShadowingScreen + AudioRecorder
renderSimpleQuestion()       → SimpleQuestionScreen
renderChunkInterpret()       → ChunkInterpretScreen
renderMaster()               → MasterReviewFeature
```
