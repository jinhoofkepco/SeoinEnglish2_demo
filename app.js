const fallbackManifest = {
  "lessons": [
    {
      "id": "u01_restaurant",
      "title": "At a Restaurant",
      "level": "A2",
      "file": "lessons/u01_restaurant.json",
      "summary": "주문하기, 맛 표현, 계산서 요청"
    },
    {
      "id": "u02_school",
      "title": "At School",
      "level": "A1",
      "file": "lessons/u02_school.json",
      "summary": "도서관, 조용함, 학교 지문"
    }
  ]
};
const embeddedLessons = {
  "u01_restaurant": {
    "schemaVersion": 1,
    "lessonId": "u01_restaurant",
    "title": "At a Restaurant",
    "level": "A2",
    "words": [
      {
        "id": "w_order",
        "text": "order",
        "meaningKo": "주문하다",
        "emoji": "🧾",
        "example": "I want to order pasta.",
        "similarWords": [
          "request",
          "ask for",
          "command"
        ]
      },
      {
        "id": "w_delicious",
        "text": "delicious",
        "meaningKo": "맛있는",
        "emoji": "😋",
        "example": "This soup is delicious.",
        "similarWords": [
          "tasty",
          "yummy",
          "flavorful"
        ]
      },
      {
        "id": "w_bill",
        "text": "bill",
        "meaningKo": "계산서",
        "emoji": "🧾",
        "example": "Can I have the bill, please?",
        "similarWords": [
          "check",
          "receipt",
          "invoice"
        ]
      }
    ],
    "comic": {
      "panels": [
        {
          "id": "p1",
          "speaker": "Mina",
          "text": "I want to order pasta.",
          "emojiScene": "👩‍🦰 ➜ 🧾 ➜ 🍝",
          "focusWordIds": [
            "w_order"
          ]
        },
        {
          "id": "p2",
          "speaker": "Waiter",
          "text": "Great choice! It is delicious.",
          "emojiScene": "👨‍🍳 ✨ 😋",
          "focusWordIds": [
            "w_delicious"
          ]
        },
        {
          "id": "p3",
          "speaker": "Mina",
          "text": "Can I have the bill, please?",
          "emojiScene": "🙋‍♀️ 🧾 💳",
          "focusWordIds": [
            "w_bill"
          ]
        }
      ]
    },
    "passage": {
      "id": "passage_01",
      "title": "Lunch Time",
      "text": "Mina goes to a restaurant. She wants to order pasta. The pasta is delicious. After lunch, she asks for the bill.",
      "sentences": [
        "Mina goes to a restaurant.",
        "She wants to order pasta.",
        "The pasta is delicious.",
        "After lunch, she asks for the bill."
      ],
      "chunks": [
        {
          "id": "c1",
          "text": "Mina goes to a restaurant.",
          "meaningKo": "미나는 식당에 간다."
        },
        {
          "id": "c2",
          "text": "She wants to order pasta.",
          "meaningKo": "그녀는 파스타를 주문하고 싶어 한다."
        },
        {
          "id": "c3",
          "text": "The pasta is delicious.",
          "meaningKo": "그 파스타는 맛있다."
        },
        {
          "id": "c4",
          "text": "After lunch, she asks for the bill.",
          "meaningKo": "점심 후에 그녀는 계산서를 요청한다."
        }
      ],
      "questions": [
        {
          "id": "q1",
          "type": "multiple_choice",
          "question": "What does Mina want to order?",
          "choices": [
            "Pasta",
            "Coffee",
            "Cake"
          ],
          "answer": "Pasta"
        }
      ]
    },
    "steps": [
      {
        "id": "s1",
        "type": "word_comic",
        "panelIds": [
          "p1",
          "p2",
          "p3"
        ]
      },
      {
        "id": "s2",
        "type": "voice_explain",
        "targetType": "word",
        "targetId": "w_order",
        "promptTemplateId": "word_basic"
      },
      {
        "id": "s3",
        "type": "similar_word_card",
        "wordId": "w_delicious",
        "answer": "tasty",
        "choices": [
          "noisy",
          "tasty",
          "empty",
          "late"
        ]
      },
      {
        "id": "s4",
        "type": "shadowing",
        "passageId": "passage_01"
      },
      {
        "id": "s5",
        "type": "simple_question",
        "questionIds": [
          "q1"
        ]
      },
      {
        "id": "s6",
        "type": "chunk_interpret",
        "chunkIds": [
          "c1",
          "c2",
          "c3",
          "c4"
        ]
      }
    ]
  },
  "u02_school": {
    "schemaVersion": 1,
    "lessonId": "u02_school",
    "title": "At School",
    "level": "A1",
    "words": [
      {
        "id": "w_library",
        "text": "library",
        "meaningKo": "도서관",
        "emoji": "📚",
        "example": "I read books in the library.",
        "similarWords": [
          "reading room",
          "book room"
        ]
      },
      {
        "id": "w_quiet",
        "text": "quiet",
        "meaningKo": "조용한",
        "emoji": "🤫",
        "example": "The library is quiet.",
        "similarWords": [
          "silent",
          "calm",
          "peaceful"
        ]
      }
    ],
    "comic": {
      "panels": [
        {
          "id": "p1",
          "speaker": "Jin",
          "text": "I read books in the library.",
          "emojiScene": "🧑 📚 🏫",
          "focusWordIds": [
            "w_library"
          ]
        },
        {
          "id": "p2",
          "speaker": "Teacher",
          "text": "Please be quiet.",
          "emojiScene": "👩‍🏫 🤫 ✨",
          "focusWordIds": [
            "w_quiet"
          ]
        }
      ]
    },
    "passage": {
      "id": "passage_01",
      "title": "The Library",
      "text": "Jin goes to the library. He reads a book. The room is quiet.",
      "sentences": [
        "Jin goes to the library.",
        "He reads a book.",
        "The room is quiet."
      ],
      "chunks": [
        {
          "id": "c1",
          "text": "Jin goes to the library.",
          "meaningKo": "진은 도서관에 간다."
        },
        {
          "id": "c2",
          "text": "He reads a book.",
          "meaningKo": "그는 책을 읽는다."
        },
        {
          "id": "c3",
          "text": "The room is quiet.",
          "meaningKo": "그 방은 조용하다."
        }
      ],
      "questions": [
        {
          "id": "q1",
          "type": "multiple_choice",
          "question": "Where does Jin go?",
          "choices": [
            "The library",
            "The park",
            "The kitchen"
          ],
          "answer": "The library"
        }
      ]
    },
    "steps": [
      {
        "id": "s1",
        "type": "word_comic",
        "panelIds": [
          "p1",
          "p2"
        ]
      },
      {
        "id": "s2",
        "type": "voice_explain",
        "targetType": "word",
        "targetId": "w_library",
        "promptTemplateId": "word_basic"
      },
      {
        "id": "s3",
        "type": "similar_word_card",
        "wordId": "w_quiet",
        "answer": "silent",
        "choices": [
          "loud",
          "silent",
          "dirty",
          "fast"
        ]
      },
      {
        "id": "s4",
        "type": "shadowing",
        "passageId": "passage_01"
      },
      {
        "id": "s5",
        "type": "simple_question",
        "questionIds": [
          "q1"
        ]
      },
      {
        "id": "s6",
        "type": "chunk_interpret",
        "chunkIds": [
          "c1",
          "c2",
          "c3"
        ]
      }
    ]
  }
};

const STORAGE = {
  currentLessonId: 'emojiDemo.v2.currentLessonId',
  currentStepIndex: 'emojiDemo.v2.currentStepIndex',
  results: 'emojiDemo.v2.results',
  traces: 'emojiDemo.v2.traces',
  voiceGateway: 'emojiDemo.v2.voiceGateway',
  masterUnlocked: 'emojiDemo.v2.masterUnlocked'
};

const state = {
  manifest: fallbackManifest,
  lessons: embeddedLessons,
  currentTab: 'lessons',
  currentLessonId: localStorage.getItem(STORAGE.currentLessonId) || fallbackManifest.lessons[0]?.id || 'u01_restaurant',
  currentStepIndex: Number(localStorage.getItem(STORAGE.currentStepIndex) || 0),
  results: safeParse(localStorage.getItem(STORAGE.results), {}),
  traces: safeParse(localStorage.getItem(STORAGE.traces), {}),
  voiceGateway: safeParse(localStorage.getItem(STORAGE.voiceGateway), {}),
  masterUnlocked: safeParse(localStorage.getItem(STORAGE.masterUnlocked), false),
  studentId: 'demo_student_01',
  studentName: 'Demo Student',
  lastVisitedStepKey: null
};

function $(selector) { return document.querySelector(selector); }
function $all(selector) { return Array.from(document.querySelectorAll(selector)); }

async function safeFetchJson(path, fallback) {
  try {
    const res = await fetch(path, { cache: 'no-store' });
    if (!res.ok) throw new Error(res.statusText);
    return await res.json();
  } catch (error) {
    return fallback;
  }
}

async function bootstrap() {
  state.manifest = await safeFetchJson('manifest.json', fallbackManifest);
  for (const item of state.manifest.lessons) {
    if (!state.lessons[item.id]) {
      state.lessons[item.id] = await safeFetchJson(item.file, embeddedLessons[item.id]);
    }
  }
  if (!state.lessons[state.currentLessonId]) {
    state.currentLessonId = state.manifest.lessons[0]?.id || Object.keys(state.lessons)[0];
  }
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  }
  bindNavigation();
  renderAll();
}

function bindNavigation() {
  $all('[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.currentTab = btn.dataset.tab;
      renderAll();
    });
  });
}

function renderAll() {
  renderHeader();
  $all('.screen').forEach(el => el.classList.toggle('active', el.id === `screen-${state.currentTab}`));
  $all('.nav-btn').forEach(el => el.classList.toggle('active', el.dataset.tab === state.currentTab));
  renderLessons();
  renderPlayer();
  renderArchitecture();
  renderJson();
  renderMaster();
  saveState();
}

function currentLesson() {
  return state.lessons[state.currentLessonId] || Object.values(state.lessons)[0];
}

function currentStep() {
  const lesson = currentLesson();
  const safeIndex = Math.min(Math.max(state.currentStepIndex, 0), lesson.steps.length - 1);
  state.currentStepIndex = safeIndex;
  return lesson.steps[safeIndex];
}

function saveState() {
  localStorage.setItem(STORAGE.currentLessonId, state.currentLessonId);
  localStorage.setItem(STORAGE.currentStepIndex, String(state.currentStepIndex));
  localStorage.setItem(STORAGE.results, JSON.stringify(state.results));
  localStorage.setItem(STORAGE.traces, JSON.stringify(state.traces));
  localStorage.setItem(STORAGE.voiceGateway, JSON.stringify(state.voiceGateway));
  localStorage.setItem(STORAGE.masterUnlocked, JSON.stringify(state.masterUnlocked));
}

function renderHeader() {
  const lesson = currentLesson();
  const completed = completedStepCount(lesson.lessonId);
  const total = lesson.steps.length || 1;
  const progress = Math.round((completed / total) * 100);
  const step = currentStep();
  const tabTitles = {
    lessons: 'Emoji English',
    player: lesson.title,
    architecture: '구조도',
    json: 'Lesson JSON',
    master: 'Master Review'
  };
  $('#headerTitle').textContent = tabTitles[state.currentTab] || 'Emoji English';
  $('#headerSubtitle').textContent = state.currentTab === 'lessons'
    ? 'JSON 단원 선택 → 독립 Step → 공통 하단 CTA'
    : state.currentTab === 'master'
      ? '학생 학습 흔적 검토 · 추후 비밀번호 접근'
      : `${lesson.level} · ${stepLabel(step.type)}`;
  $('#headerBadge').textContent = state.currentTab === 'master' ? 'Teacher' : `${progress}%`;
  $('#progressFill').style.width = `${progress}%`;
  $('#progressLeft').textContent = `${completed}/${lesson.steps.length} 완료`;
  $('#progressRight').textContent = Object.keys(state.results[lesson.lessonId] || {}).length ? '진행 저장됨' : '새 단원';
}

function renderLessons() {
  const container = $('#lessonList');
  if (!container) return;
  container.innerHTML = '';
  state.manifest.lessons.forEach(item => {
    const lesson = state.lessons[item.id];
    if (!lesson) return;
    const completed = completedStepCount(item.id);
    const progress = Math.round((completed / lesson.steps.length) * 100);
    const btn = document.createElement('button');
    btn.className = `lesson-card ${item.id === state.currentLessonId ? 'active' : ''}`;
    btn.innerHTML = `
      <div class="lesson-main">
        <div class="lesson-title">${escapeHtml(item.title)}</div>
        <div class="lesson-meta">${escapeHtml(item.level)} · ${lesson.steps.length} steps · 완료 ${completed}/${lesson.steps.length}</div>
        <div class="lesson-summary">${escapeHtml(item.summary || '')}</div>
        <div class="lesson-mini-progress"><span style="width:${progress}%"></span></div>
      </div>
      <div class="lesson-arrow">›</div>
    `;
    btn.addEventListener('click', () => {
      state.currentLessonId = item.id;
      state.currentStepIndex = firstIncompleteStepIndex(lesson);
      state.currentTab = 'player';
      state.lastVisitedStepKey = null;
      renderAll();
      toast(`${item.title} 단원을 시작합니다.`);
    });
    container.appendChild(btn);
  });
}

function renderPlayer() {
  const lesson = currentLesson();
  const step = currentStep();
  trackStepVisit(lesson, step);
  syncDerivedCompletion(lesson, step);

  $('#playerLessonTitle').textContent = lesson.title;
  $('#playerStepPill').textContent = stepLabel(step.type);
  $('#stepCounter').textContent = `${state.currentStepIndex + 1} / ${lesson.steps.length}`;
  $('#playerBody').innerHTML = renderStep(step, lesson);

  const complete = isStepComplete(lesson, step);
  const isLast = state.currentStepIndex === lesson.steps.length - 1;
  $('#prevStepBtn').disabled = state.currentStepIndex === 0;
  $('#nextStepBtn').disabled = !complete;
  $('#nextStepBtn').textContent = !complete
    ? '완료 후 활성화'
    : isLast
      ? nextLessonId(lesson.lessonId) ? '단원 완료 · 다음 단원으로' : '전체 학습 완료'
      : '다음 단계로 가기';
  $('#stepCtaStatus').innerHTML = complete
    ? '<strong>완료됨</strong> · 공통 하단 버튼으로만 다음 순서로 이동합니다.'
    : completionHint(step, lesson);
  $('#stepCtaRule').textContent = complete ? 'CTA 활성' : '대기 중';

  bindStepEvents(step, lesson);
  bindCommonFooter();
}

function renderStep(step, lesson) {
  switch (step.type) {
    case 'word_comic': return renderWordComic(step, lesson);
    case 'voice_explain': return renderVoiceExplain(step, lesson);
    case 'similar_word_card': return renderSimilarCard(step, lesson);
    case 'shadowing': return renderShadowing(step, lesson);
    case 'simple_question': return renderSimpleQuestion(step, lesson);
    case 'chunk_interpret': return renderChunkInterpret(step, lesson);
    default: return `<div class="empty">지원하지 않는 Step입니다: ${escapeHtml(step.type)}</div>`;
  }
}

function renderWordComic(step, lesson) {
  const panels = step.panelIds.map(id => lesson.comic.panels.find(p => p.id === id)).filter(Boolean);
  const done = isStepComplete(lesson, step);
  return `
    <h2 class="step-title">단어로 만든 이모티콘 만화</h2>
    <p class="step-subtitle">WordComicStep은 panelIds만 받아 화면을 그리고, 완료 신호만 LessonPlayer에 돌려줍니다.</p>
    <div class="step-rule"><span>✅</span><div><strong>완료 조건</strong><br>만화 패널을 확인한 뒤 아래의 “만화 내용 확인”을 누르면 공통 하단 CTA가 활성화됩니다.</div></div>
    ${panels.map(panel => `
      <div class="comic-panel">
        <div class="comic-scene">${escapeHtml(panel.emojiScene)}</div>
        <div class="speaker">${escapeHtml(panel.speaker)}</div>
        <div class="dialogue">“${highlightWords(panel.text, panel.focusWordIds, lesson)}”</div>
        <div class="word-chip-row">${panel.focusWordIds.map(id => renderWordChip(id, lesson)).join('')}</div>
      </div>
    `).join('')}
    <div class="completion-panel ${done ? 'done' : ''}">
      <div class="review-head">
        <div>
          <div class="pill ${done ? 'success' : 'gray'}">${done ? '완료됨' : 'Step 내부 완료 신호'}</div>
          <div class="timeline-detail" style="margin-top:8px;">이 버튼은 다음 화면으로 이동하지 않고 StepResult.Completed만 저장합니다.</div>
        </div>
        <button class="btn ${done ? 'success' : 'secondary'}" data-action="comic-complete">${done ? '확인 완료' : '만화 내용 확인'}</button>
      </div>
    </div>
  `;
}

function renderVoiceExplain(step, lesson) {
  const target = resolveVoiceTarget(step, lesson) || { text: 'unknown', meaningKo: '', example: '' };
  const isChunk = step.targetType === 'chunk';
  const done = isStepComplete(lesson, step);
  const openCount = actionCount(lesson.lessonId, step.id, 'voice_open');
  const voiceSession = getVoiceGatewaySession(lesson.lessonId, step.id);
  const prompt = buildVoicePrompt(step, target);
  const chatGptUrl = buildChatGptUrl(prompt);
  return `
    <h2 class="step-title">GPT Voice 설명 연결</h2>
    <p class="step-subtitle">VoiceExplainStep은 VoiceGateway만 호출합니다. 지금 데모에서는 프롬프트 복사와 ChatGPT 열기를 담당하고, 나중에 WebView/Custom Tab/Realtime API로 교체할 수 있습니다.</p>
    <div class="step-rule"><span>✅</span><div><strong>완료 조건</strong><br>GPT Voice를 열어 설명을 들은 뒤 “설명 들었어요”를 누르면 공통 하단 CTA가 활성화됩니다.</div></div>
    <div class="voice-window">
      <div class="voice-topbar"><span>VoiceGateway</span><span>${openCount}회 실행</span></div>
      <div class="voice-body">
        <div class="voice-word">${escapeHtml(isChunk ? 'Chunk' : target.text)}</div>
        <div class="voice-meaning">${escapeHtml(isChunk ? target.text : target.meaningKo)}</div>
        <div class="voice-script">
          ${isChunk
            ? `이 청크를 천천히 읽고 한국어로 설명합니다. “${escapeHtml(target.text)}”`
            : `“${escapeHtml(target.text)}”는 ${escapeHtml(target.meaningKo)}라는 뜻입니다. 예문: ${escapeHtml(target.example)}`}
        </div>
        <div class="wave" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
      </div>
    </div>
    <div class="voice-gateway-panel ${voiceSession?.status === 'opened' ? 'opened' : ''}">
      <div class="voice-gateway-head">
        <div>
          <strong>${voiceSession ? 'ChatGPT 실행 준비됨' : '휴대폰 확인 흐름'}</strong>
          <span>${voiceSession ? '프롬프트가 저장되었습니다. 새 탭이 안 열렸다면 아래 링크를 누르세요.' : '버튼을 누르면 프롬프트를 복사하고 ChatGPT를 새 탭으로 엽니다.'}</span>
        </div>
        <span class="pill ${voiceSession ? 'success' : 'gray'}">${voiceSession ? 'Ready' : 'Waiting'}</span>
      </div>
      <div class="btn-row voice-action-row">
        <button class="btn secondary" data-action="voice-open">🎙 GPT Voice 열기</button>
        <button class="btn ${done ? 'success' : 'primary'}" data-action="voice-complete">${done ? '설명 완료됨' : '설명 들었어요'}</button>
      </div>
      ${voiceSession ? `
        <label class="voice-prompt-label" for="voicePromptBox">전달할 프롬프트</label>
        <textarea class="voice-prompt-box" id="voicePromptBox" readonly>${escapeHtml(voiceSession.prompt || prompt)}</textarea>
        <a class="btn secondary block voice-manual-link" href="${escapeHtml(voiceSession.url || chatGptUrl)}" target="_blank" rel="noopener">ChatGPT 다시 열기</a>
      ` : ''}
    </div>
  `;
}

function renderSimilarCard(step, lesson) {
  const word = lesson.words.find(w => w.id === step.wordId) || {};
  const result = getStepResult(lesson.lessonId, step.id);
  return `
    <h2 class="step-title">비슷한 단어 카드 고르기</h2>
    <p class="step-subtitle"><strong>${escapeHtml(word.text)}</strong>와 가장 비슷한 단어를 고르세요. 선택 즉시 StepResult.Scored가 저장됩니다.</p>
    <div class="step-rule"><span>✅</span><div><strong>완료 조건</strong><br>정답 또는 오답 카드를 하나 선택하면 공통 하단 CTA가 활성화됩니다.</div></div>
    <div class="card" style="background:#f8fafc; box-shadow:none;">
      <div class="comic-scene">${escapeHtml(word.emoji || '🃏')}</div>
      <div class="dialogue">${escapeHtml(word.example || '')}</div>
    </div>
    <div class="choice-grid">
      ${step.choices.map(choice => {
        let cls = '';
        if (result?.selected === choice && choice === step.answer) cls = 'selected-correct';
        else if (result?.selected === choice) cls = 'selected-wrong';
        else if (result?.selected && choice === step.answer) cls = 'selected-correct';
        return `<button class="choice-btn ${cls}" data-choice="${escapeHtml(choice)}" ${result?.selected ? 'disabled' : ''}>${escapeHtml(choice)}</button>`;
      }).join('')}
    </div>
  `;
}

function renderShadowing(step, lesson) {
  const practiced = practicedSentenceIndices(lesson.lessonId, step.id);
  const played = playedSentenceIndices(lesson.lessonId, step.id);
  return `
    <h2 class="step-title">지문 쉐도잉</h2>
    <p class="step-subtitle">ShadowingStep은 문장별 듣기/따라 말하기 흔적을 TraceRepository에 남깁니다.</p>
    <div class="step-rule"><span>✅</span><div><strong>완료 조건</strong><br>모든 문장에서 “따라 말하기 완료”를 누르면 공통 하단 CTA가 활성화됩니다. 현재는 실제 녹음 대신 상태만 모의 처리합니다.</div></div>
    ${lesson.passage.sentences.map((sentence, idx) => {
      const done = practiced.has(idx);
      return `
        <div class="shadow-sentence ${done ? 'done' : ''}">
          <div class="review-head">
            <div class="pill ${done ? 'success' : played.has(idx) ? 'warning' : 'gray'}">Sentence ${idx + 1}</div>
            <div class="pill ${done ? 'success' : 'gray'}">${done ? '따라 말함' : '대기'}</div>
          </div>
          <div class="shadow-text" style="margin-top:10px;">${escapeHtml(sentence)}</div>
          <div class="shadow-actions">
            <button class="btn small gray" data-action="play-sentence" data-sentence-index="${idx}" data-sentence="${escapeHtml(sentence)}">▶ 듣기</button>
            <button class="btn small ${done ? 'success' : 'secondary'}" data-action="shadow-practice" data-sentence-index="${idx}" data-sentence="${escapeHtml(sentence)}">${done ? '완료됨' : '● 따라 말하기 완료'}</button>
          </div>
        </div>
      `;
    }).join('')}
  `;
}

function renderSimpleQuestion(step, lesson) {
  const question = lesson.passage.questions.find(q => q.id === step.questionIds[0]) || {};
  const result = getStepResult(lesson.lessonId, step.id);
  return `
    <h2 class="step-title">지문 간단 질문</h2>
    <p class="step-subtitle">SimpleQuestionStep은 답안 선택 결과를 StepResult.Scored로 반환합니다.</p>
    <div class="step-rule"><span>✅</span><div><strong>완료 조건</strong><br>보기 하나를 선택하면 공통 하단 CTA가 활성화됩니다.</div></div>
    <div class="card" style="background:#f8fafc; box-shadow:none;">
      <div class="pill purple">Passage</div>
      <p style="line-height:1.6; margin-bottom:0;">${escapeHtml(lesson.passage.text)}</p>
    </div>
    <h3 class="section-title" style="margin-top:18px;">${escapeHtml(question.question || '')}</h3>
    <div class="choice-grid single" style="grid-template-columns:1fr;">
      ${(question.choices || []).map(choice => {
        let cls = '';
        if (result?.selected === choice && choice === question.answer) cls = 'selected-correct';
        else if (result?.selected === choice) cls = 'selected-wrong';
        else if (result?.selected && choice === question.answer) cls = 'selected-correct';
        return `<button class="choice-btn ${cls}" style="min-height:60px;" data-question-choice="${escapeHtml(choice)}" ${result?.selected ? 'disabled' : ''}>${escapeHtml(choice)}</button>`;
      }).join('')}
    </div>
  `;
}

function renderChunkInterpret(step, lesson) {
  const chunks = step.chunkIds.map(id => lesson.passage.chunks.find(c => c.id === id)).filter(Boolean);
  const opened = openedChunkIds(lesson.lessonId, step.id);
  return `
    <h2 class="step-title">지문 청크 해석</h2>
    <p class="step-subtitle">ChunkInterpretStep은 chunkIds만 받아 청크 UI를 만들고, 청크별 해석 확인 흔적을 기록합니다.</p>
    <div class="step-rule"><span>✅</span><div><strong>완료 조건</strong><br>모든 청크의 해석을 한 번 이상 열면 공통 하단 CTA가 활성화됩니다. GPT Voice 연결은 별도 흔적으로 저장됩니다.</div></div>
    ${chunks.map((chunk, idx) => {
      const isOpen = opened.has(chunk.id);
      return `
        <div class="chunk-item ${isOpen ? 'open done' : ''}" data-chunk-id="${escapeHtml(chunk.id)}">
          <div class="review-head">
            <div class="pill ${isOpen ? 'success' : 'gray'}">Chunk ${idx + 1}</div>
            <div class="pill ${isOpen ? 'success' : 'gray'}">${isOpen ? '해석 확인' : '대기'}</div>
          </div>
          <div class="chunk-en" style="margin-top:10px;">${escapeHtml(chunk.text)}</div>
          <div class="chunk-ko">${escapeHtml(chunk.meaningKo)}</div>
          <div class="shadow-actions">
            <button class="btn small gray" data-action="toggle-chunk">${isOpen ? '해석 접기' : '해석 보기'}</button>
            <button class="btn small secondary" data-action="chunk-voice" data-chunk-id="${escapeHtml(chunk.id)}">GPT Voice</button>
          </div>
        </div>
      `;
    }).join('')}
  `;
}

function bindStepEvents(step, lesson) {
  $all('[data-action="comic-complete"]').forEach(btn => btn.addEventListener('click', () => {
    markStepComplete(lesson.lessonId, step.id, { kind: 'Completed', completed: true });
    addTrace(lesson.lessonId, step.id, 'content_confirmed', { screen: 'word_comic' });
    renderAll();
    toast('만화 확인 완료. 하단 버튼이 활성화되었습니다.');
  }));

  $all('[data-action="voice-open"]').forEach(btn => btn.addEventListener('click', () => {
    const target = resolveVoiceTarget(step, lesson);
    const session = openVoiceGateway(lesson, step, target);
    addTrace(lesson.lessonId, step.id, 'voice_open', {
      targetType: step.targetType,
      targetId: step.targetId,
      text: target.text,
      gatewayUrl: session.url
    });
    renderAll();
  }));

  $all('[data-action="voice-complete"]').forEach(btn => btn.addEventListener('click', () => {
    const target = resolveVoiceTarget(step, lesson);
    markStepComplete(lesson.lessonId, step.id, {
      kind: 'VoiceCompleted',
      completed: true,
      targetType: step.targetType,
      targetId: step.targetId,
      text: target?.text || ''
    });
    addTrace(lesson.lessonId, step.id, 'content_confirmed', { screen: 'voice_explain' });
    renderAll();
    toast('Voice 설명 완료. 하단 버튼이 활성화되었습니다.');
  }));

  $all('[data-choice]').forEach(btn => btn.addEventListener('click', () => {
    const selected = btn.dataset.choice;
    const correct = selected === step.answer;
    markStepComplete(lesson.lessonId, step.id, {
      kind: 'Scored',
      completed: true,
      selected,
      answer: step.answer,
      score: correct ? 1 : 0,
      maxScore: 1
    });
    addTrace(lesson.lessonId, step.id, 'answer_submit', { selected, answer: step.answer, correct });
    renderAll();
    toast(correct ? '정답입니다. 하단 버튼이 활성화되었습니다.' : `오답입니다. 정답은 ${step.answer}.`);
  }));

  $all('[data-question-choice]').forEach(btn => btn.addEventListener('click', () => {
    const question = lesson.passage.questions.find(q => q.id === step.questionIds[0]);
    const selected = btn.dataset.questionChoice;
    const correct = selected === question.answer;
    markStepComplete(lesson.lessonId, step.id, {
      kind: 'Scored',
      completed: true,
      selected,
      answer: question.answer,
      score: correct ? 1 : 0,
      maxScore: 1
    });
    addTrace(lesson.lessonId, step.id, 'answer_submit', { selected, answer: question.answer, correct });
    renderAll();
    toast(correct ? '정답입니다. 하단 버튼이 활성화되었습니다.' : `오답입니다. 정답은 ${question.answer}.`);
  }));

  $all('[data-action="play-sentence"]').forEach(btn => btn.addEventListener('click', () => {
    const index = Number(btn.dataset.sentenceIndex);
    const sentence = btn.dataset.sentence;
    speak(sentence);
    addTrace(lesson.lessonId, step.id, 'sentence_play', { index, sentence });
    renderAll();
    toast('문장 재생을 시뮬레이션합니다.');
  }));

  $all('[data-action="shadow-practice"]').forEach(btn => btn.addEventListener('click', () => {
    const index = Number(btn.dataset.sentenceIndex);
    const sentence = btn.dataset.sentence;
    addTrace(lesson.lessonId, step.id, 'shadow_practice', { index, sentence, audioFilePath: `mock://shadowing/${lesson.lessonId}/${step.id}/${index}.m4a` });
    syncDerivedCompletion(lesson, step);
    renderAll();
    toast('따라 말하기 흔적을 저장했습니다.');
  }));

  $all('[data-action="toggle-chunk"]').forEach(btn => btn.addEventListener('click', () => {
    const item = btn.closest('.chunk-item');
    const chunkId = item.dataset.chunkId;
    const chunk = lesson.passage.chunks.find(c => c.id === chunkId);
    const willOpen = !item.classList.contains('open');
    item.classList.toggle('open');
    btn.textContent = item.classList.contains('open') ? '해석 접기' : '해석 보기';
    if (willOpen) {
      addTrace(lesson.lessonId, step.id, 'chunk_open', { chunkId, text: chunk?.text || '' });
      syncDerivedCompletion(lesson, step);
      renderAll();
      toast('청크 해석 확인 흔적을 저장했습니다.');
    }
  }));

  $all('[data-action="chunk-voice"]').forEach(btn => btn.addEventListener('click', () => {
    const chunk = lesson.passage.chunks.find(c => c.id === btn.dataset.chunkId);
    speak(chunk.text);
    addTrace(lesson.lessonId, step.id, 'chunk_voice', { chunkId: chunk.id, text: chunk.text });
    renderAll();
    toast('청크 Voice 설명 연결을 시뮬레이션합니다.');
  }));
}

function bindCommonFooter() {
  $('#prevStepBtn').onclick = () => {
    state.currentStepIndex = Math.max(0, state.currentStepIndex - 1);
    state.lastVisitedStepKey = null;
    renderAll();
  };
  $('#nextStepBtn').onclick = () => {
    const lesson = currentLesson();
    const step = currentStep();
    if (!isStepComplete(lesson, step)) {
      toast('이 Step의 완료 조건을 먼저 충족하세요.');
      return;
    }
    if (state.currentStepIndex < lesson.steps.length - 1) {
      state.currentStepIndex += 1;
      state.lastVisitedStepKey = null;
      renderAll();
      return;
    }
    const nextId = nextLessonId(lesson.lessonId);
    addLessonTrace(lesson.lessonId, 'lesson_completed', { completedSteps: completedStepCount(lesson.lessonId), totalSteps: lesson.steps.length });
    if (nextId) {
      const next = state.lessons[nextId];
      state.currentLessonId = nextId;
      state.currentStepIndex = firstIncompleteStepIndex(next);
      state.lastVisitedStepKey = null;
      renderAll();
      toast(`${next.title} 단원으로 이동했습니다.`);
    } else {
      state.currentTab = 'lessons';
      renderAll();
      toast('모든 데모 단원을 완료했습니다.');
    }
  };
}

function renderArchitecture() {
  const body = $('#architectureBody');
  if (!body) return;
  body.innerHTML = `
    <div class="arch-flow">
      <div class="arch-node"><strong>assets/lessons/*.json</strong><span>단어, 만화 패널, 지문, 청크, 질문, steps 순서를 가진 콘텐츠 원본</span></div>
      <div class="arch-arrow">↓</div>
      <div class="arch-node"><strong>LessonRepository</strong><span>manifest 로드 · lessonId로 JSON 파싱 · 참조 무결성 검증</span></div>
      <div class="arch-arrow">↓</div>
      <div class="arch-node"><strong>LessonPlayerViewModel</strong><span>currentStepIndex, StepResult, TraceEvent, 완료 조건을 중앙 통제</span></div>
      <div class="arch-arrow">↓</div>
      <div class="arch-group">
        <div class="pill">StepRenderer</div>
        <div class="arch-grid">
          <div class="mini-node">WordComicStep</div>
          <div class="mini-node">VoiceExplainStep</div>
          <div class="mini-node">SimilarWordCardStep</div>
          <div class="mini-node">ShadowingStep</div>
          <div class="mini-node">SimpleQuestionStep</div>
          <div class="mini-node">ChunkInterpretStep</div>
        </div>
      </div>
      <div class="arch-arrow">↓</div>
      <div class="arch-node"><strong>CommonBottomCta</strong><span>각 Step 내부 버튼이 아니라 공통 하단 CTA가 다음 단계/다음 단원 이동을 담당</span></div>
      <div class="arch-arrow">↓</div>
      <div class="arch-node"><strong>ProgressRepository + TraceRepository</strong><span>StepResult와 학습 흔적을 저장. 데모에서는 localStorage 사용</span></div>
      <div class="arch-arrow">↓</div>
      <div class="arch-node"><strong>MasterReviewFeature</strong><span>학생 흔적 검토 전용 기능. Step feature를 직접 호출하지 않고 저장소의 기록만 읽음</span></div>
    </div>
  `;
  const lesson = currentLesson();
  const resultRows = lesson.steps.map(step => {
    const result = getStepResult(lesson.lessonId, step.id);
    const trace = getTrace(lesson.lessonId, step.id);
    return `<tr><td>${step.id}<br>${stepLabel(step.type)}</td><td>${result ? escapeHtml(JSON.stringify(result)) : '아직 없음'}<br><span style="color:#667085; font-weight:600;">trace ${trace.actions.length}건</span></td></tr>`;
  }).join('');
  $('#stateBody').innerHTML = `
    <table class="state-table">
      <tr><td>studentId</td><td>${escapeHtml(state.studentId)}</td></tr>
      <tr><td>lessonId</td><td>${escapeHtml(lesson.lessonId)}</td></tr>
      <tr><td>currentStepIndex</td><td>${state.currentStepIndex}</td></tr>
      ${resultRows}
    </table>
    <div class="btn-row">
      <button class="btn danger" id="resetDemoBtn">진행·흔적 초기화</button>
    </div>
  `;
  $('#resetDemoBtn')?.addEventListener('click', () => {
    state.results = {};
    state.traces = {};
    state.currentStepIndex = 0;
    state.lastVisitedStepKey = null;
    saveState();
    renderAll();
    toast('진행 상태와 학습 흔적을 초기화했습니다.');
  });
}

function renderJson() {
  const target = $('#jsonBody');
  if (!target) return;
  const lesson = currentLesson();
  target.textContent = JSON.stringify({ lesson, progressResults: state.results[lesson.lessonId] || {}, traceContractExample: traceContractExample() }, null, 2);
}

function renderMaster() {
  const body = $('#masterBody');
  if (!body) return;
  if (!state.masterUnlocked) {
    body.innerHTML = `
      <div class="master-lock">
        <div class="lock-icon">🔒</div>
        <h3 class="section-title">선생님 검토 영역</h3>
        <p class="section-desc">실제 앱에서는 비밀번호, PIN, 또는 관리자 계정으로 접근시키면 됩니다. 현재 데모는 구조 확인용이라 버튼으로 입장합니다.</p>
        <button class="btn primary" data-action="master-unlock-demo">마스터 모드 데모 입장</button>
      </div>
    `;
    $('[data-action="master-unlock-demo"]')?.addEventListener('click', () => {
      state.masterUnlocked = true;
      saveState();
      renderAll();
      toast('마스터 모드에 입장했습니다.');
    });
    return;
  }

  const metrics = masterMetrics();
  const lessonCards = state.manifest.lessons.map(item => renderLessonReviewCard(item)).join('');
  body.innerHTML = `
    <div class="review-head">
      <div>
        <div class="pill purple">${escapeHtml(state.studentName)}</div>
        <h3 class="section-title" style="margin:10px 0 0;">학생 학습 흔적 대시보드</h3>
      </div>
      <button class="btn small gray" data-action="master-lock">잠금</button>
    </div>
    <div class="stat-grid">
      <div class="stat-card"><div class="stat-value">${metrics.completedSteps}</div><div class="stat-label">완료 Step</div></div>
      <div class="stat-card"><div class="stat-value">${metrics.scoreText}</div><div class="stat-label">퀴즈 점수</div></div>
      <div class="stat-card"><div class="stat-value">${metrics.voiceCount}</div><div class="stat-label">Voice 연결</div></div>
      <div class="stat-card"><div class="stat-value">${metrics.traceCount}</div><div class="stat-label">학습 흔적</div></div>
    </div>
    <div class="card" style="box-shadow:none; background:#f8fafc; margin:10px 0 14px;">
      <h3 class="section-title" style="font-size:16px;">마스터 모드 분리 원칙</h3>
      <p class="section-desc" style="margin-bottom:0;">MasterReviewFeature는 WordComicScreen, ShadowingScreen 같은 개별 Step을 직접 참조하지 않고, TraceRepository의 공통 기록만 읽습니다. 그래서 마스터 화면도 기능별로 독립 코딩할 수 있습니다.</p>
    </div>
    ${lessonCards}
  `;
  $('[data-action="master-lock"]')?.addEventListener('click', () => {
    state.masterUnlocked = false;
    saveState();
    renderAll();
    toast('마스터 모드를 잠갔습니다.');
  });
}

function renderLessonReviewCard(item) {
  const lesson = state.lessons[item.id];
  if (!lesson) return '';
  const completed = completedStepCount(item.id);
  const progress = Math.round((completed / lesson.steps.length) * 100);
  const rows = lesson.steps.map(step => renderStepTraceRow(lesson, step)).join('');
  return `
    <div class="review-card">
      <div class="review-head">
        <div>
          <div class="review-title">${escapeHtml(item.title)}</div>
          <div class="review-meta">${escapeHtml(item.level)} · 완료 ${completed}/${lesson.steps.length} · ${progress}%</div>
        </div>
        <div class="pill ${progress === 100 ? 'success' : progress > 0 ? 'warning' : 'gray'}">${progress === 100 ? '완료' : progress > 0 ? '진행중' : '미시작'}</div>
      </div>
      <div class="lesson-mini-progress"><span style="width:${progress}%"></span></div>
      <div class="timeline">${rows}</div>
    </div>
  `;
}

function renderStepTraceRow(lesson, step) {
  const trace = getTrace(lesson.lessonId, step.id);
  const result = getStepResult(lesson.lessonId, step.id);
  const status = result?.completed ? 'done' : trace.actions.length ? 'active' : 'empty';
  const icon = status === 'done' ? '✓' : status === 'active' ? '…' : '·';
  const detail = describeStepTrace(lesson, step, trace, result);
  const recent = trace.actions.slice(-3).map(a => `${formatTime(a.at)} ${actionLabel(a.action)}`).join(' · ') || '아직 기록 없음';
  return `
    <div class="timeline-item">
      <div class="status-dot ${status === 'done' ? 'done' : status === 'active' ? 'active' : ''}">${icon}</div>
      <div>
        <div class="timeline-title">${escapeHtml(step.id)} · ${stepLabel(step.type)}</div>
        <div class="timeline-detail">${detail}</div>
        <div class="timeline-actions">최근: ${escapeHtml(recent)}</div>
      </div>
    </div>
  `;
}

function describeStepTrace(lesson, step, trace, result) {
  if (!trace.actions.length && !result) return '학생이 아직 이 Step에 도달하지 않았습니다.';
  if (step.type === 'similar_word_card' || step.type === 'simple_question') {
    return result ? `선택: ${escapeHtml(result.selected)} · 정답: ${escapeHtml(result.answer)} · 점수 ${result.score}/${result.maxScore}` : '문제 화면에 진입했지만 아직 답안 선택 전입니다.';
  }
  if (step.type === 'shadowing') {
    const practiced = practicedSentenceIndices(lesson.lessonId, step.id).size;
    const played = actionCount(lesson.lessonId, step.id, 'sentence_play');
    return `문장 재생 ${played}회 · 따라 말하기 ${practiced}/${lesson.passage.sentences.length}문장`;
  }
  if (step.type === 'chunk_interpret') {
    const opened = openedChunkIds(lesson.lessonId, step.id).size;
    const voice = actionCount(lesson.lessonId, step.id, 'chunk_voice');
    return `해석 확인 ${opened}/${step.chunkIds.length}청크 · 청크 Voice ${voice}회`;
  }
  if (step.type === 'voice_explain') {
    return `GPT Voice 연결 ${actionCount(lesson.lessonId, step.id, 'voice_open')}회 · 완료 여부 ${result?.completed ? '완료' : '미완료'}`;
  }
  if (step.type === 'word_comic') {
    return `만화 확인 ${actionCount(lesson.lessonId, step.id, 'content_confirmed')}회 · 완료 여부 ${result?.completed ? '완료' : '미완료'}`;
  }
  return result?.completed ? '완료됨' : '진행 기록 있음';
}

function trackStepVisit(lesson, step) {
  const key = `${lesson.lessonId}:${step.id}`;
  if (state.lastVisitedStepKey !== key) {
    addTrace(lesson.lessonId, step.id, 'step_visit', { stepType: step.type, stepIndex: state.currentStepIndex });
    state.lastVisitedStepKey = key;
  }
}

function syncDerivedCompletion(lesson, step) {
  if (isStepComplete(lesson, step)) return;
  if (step.type === 'shadowing') {
    const practiced = practicedSentenceIndices(lesson.lessonId, step.id);
    if (practiced.size >= lesson.passage.sentences.length) {
      markStepComplete(lesson.lessonId, step.id, {
        kind: 'ShadowingRecorded',
        completed: true,
        practicedSentences: practiced.size,
        totalSentences: lesson.passage.sentences.length,
        audioFilePath: `mock://shadowing/${lesson.lessonId}/${step.id}`
      }, { silent: true });
    }
  }
  if (step.type === 'chunk_interpret') {
    const opened = openedChunkIds(lesson.lessonId, step.id);
    if (opened.size >= step.chunkIds.length) {
      markStepComplete(lesson.lessonId, step.id, {
        kind: 'Completed',
        completed: true,
        openedChunks: Array.from(opened),
        totalChunks: step.chunkIds.length
      }, { silent: true });
    }
  }
}

function markStepComplete(lessonId, stepId, result, options = {}) {
  const existing = getStepResult(lessonId, stepId);
  if (existing?.completed && !options.force) return;
  const now = new Date().toISOString();
  const finalResult = { ...result, completed: true, completedAt: now };
  state.results[lessonId] = state.results[lessonId] || {};
  state.results[lessonId][stepId] = finalResult;
  const trace = ensureTrace(lessonId, stepId);
  trace.result = finalResult;
  trace.completedAt = now;
  trace.updatedAt = now;
  trace.actions.push({ at: now, action: 'step_completed', detail: { kind: finalResult.kind } });
  saveState();
}

function addTrace(lessonId, stepId, action, detail = {}) {
  const trace = ensureTrace(lessonId, stepId);
  const now = new Date().toISOString();
  trace.actions.push({ at: now, action, detail });
  trace.updatedAt = now;
  if (action === 'step_visit') trace.visits = (trace.visits || 0) + 1;
  saveState();
}

function addLessonTrace(lessonId, action, detail = {}) {
  const root = state.traces[state.studentId] = state.traces[state.studentId] || {};
  const lessonTrace = root[lessonId] = root[lessonId] || {};
  const summary = lessonTrace.__lesson = lessonTrace.__lesson || { actions: [] };
  summary.actions.push({ at: new Date().toISOString(), action, detail });
  summary.updatedAt = new Date().toISOString();
  saveState();
}

function ensureTrace(lessonId, stepId) {
  const root = state.traces[state.studentId] = state.traces[state.studentId] || {};
  const lessonTrace = root[lessonId] = root[lessonId] || {};
  const now = new Date().toISOString();
  lessonTrace[stepId] = lessonTrace[stepId] || { visits: 0, actions: [], createdAt: now, updatedAt: now, result: null, completedAt: null };
  return lessonTrace[stepId];
}

function getTrace(lessonId, stepId) {
  return state.traces[state.studentId]?.[lessonId]?.[stepId] || { visits: 0, actions: [], result: null, completedAt: null };
}

function getStepResult(lessonId, stepId) {
  return state.results[lessonId]?.[stepId];
}

function isStepComplete(lesson, step) {
  return Boolean(getStepResult(lesson.lessonId, step.id)?.completed);
}

function completedStepCount(lessonId) {
  const lesson = state.lessons[lessonId];
  if (!lesson) return 0;
  return lesson.steps.filter(step => getStepResult(lessonId, step.id)?.completed).length;
}

function firstIncompleteStepIndex(lesson) {
  const idx = lesson.steps.findIndex(step => !getStepResult(lesson.lessonId, step.id)?.completed);
  return idx === -1 ? 0 : idx;
}

function nextLessonId(currentId) {
  const ids = state.manifest.lessons.map(l => l.id);
  const idx = ids.indexOf(currentId);
  return idx >= 0 && idx < ids.length - 1 ? ids[idx + 1] : null;
}

function completionHint(step, lesson) {
  const hints = {
    word_comic: '만화 내용 확인을 누르면 하단 버튼이 활성화됩니다.',
    voice_explain: '설명 들었어요를 누르면 하단 버튼이 활성화됩니다.',
    similar_word_card: '비슷한 단어 카드를 선택하면 하단 버튼이 활성화됩니다.',
    shadowing: `모든 문장에서 따라 말하기 완료를 누르세요.`,
    simple_question: '질문 보기를 하나 선택하면 하단 버튼이 활성화됩니다.',
    chunk_interpret: '모든 청크 해석을 한 번 이상 열면 하단 버튼이 활성화됩니다.'
  };
  return hints[step.type] || 'Step 완료 조건을 충족하세요.';
}

function actionCount(lessonId, stepId, action) {
  return getTrace(lessonId, stepId).actions.filter(item => item.action === action).length;
}

function openedChunkIds(lessonId, stepId) {
  return new Set(getTrace(lessonId, stepId).actions.filter(item => item.action === 'chunk_open').map(item => item.detail.chunkId));
}

function practicedSentenceIndices(lessonId, stepId) {
  return new Set(getTrace(lessonId, stepId).actions.filter(item => item.action === 'shadow_practice').map(item => Number(item.detail.index)));
}

function playedSentenceIndices(lessonId, stepId) {
  return new Set(getTrace(lessonId, stepId).actions.filter(item => item.action === 'sentence_play').map(item => Number(item.detail.index)));
}

function masterMetrics() {
  let completedSteps = 0;
  let traceCount = 0;
  let voiceCount = 0;
  let score = 0;
  let maxScore = 0;
  for (const item of state.manifest.lessons) {
    const lesson = state.lessons[item.id];
    if (!lesson) continue;
    for (const step of lesson.steps) {
      const result = getStepResult(lesson.lessonId, step.id);
      const trace = getTrace(lesson.lessonId, step.id);
      if (result?.completed) completedSteps += 1;
      traceCount += trace.actions.length;
      voiceCount += trace.actions.filter(a => a.action === 'voice_open' || a.action === 'chunk_voice').length;
      if (result?.kind === 'Scored') {
        score += Number(result.score || 0);
        maxScore += Number(result.maxScore || 0);
      }
    }
  }
  return { completedSteps, traceCount, voiceCount, scoreText: maxScore ? `${score}/${maxScore}` : '0/0' };
}

function stepLabel(type) {
  const map = {
    word_comic: '이모티콘 만화',
    voice_explain: 'GPT Voice 설명',
    similar_word_card: '비슷한 단어 카드',
    shadowing: '지문 쉐도잉',
    simple_question: '간단 질문',
    chunk_interpret: '청크 해석'
  };
  return map[type] || type;
}

function actionLabel(action) {
  const map = {
    step_visit: '진입',
    content_confirmed: '내용 확인',
    voice_open: 'Voice 연결',
    answer_submit: '답안 제출',
    sentence_play: '문장 듣기',
    shadow_practice: '따라 말하기',
    chunk_open: '청크 열기',
    chunk_voice: '청크 Voice',
    step_completed: 'Step 완료',
    lesson_completed: '단원 완료'
  };
  return map[action] || action;
}

function renderWordChip(id, lesson) {
  const word = lesson.words.find(w => w.id === id);
  if (!word) return '';
  return `<span class="word-chip">${escapeHtml(word.emoji)} ${escapeHtml(word.text)} · ${escapeHtml(word.meaningKo)}</span>`;
}

function resolveVoiceTarget(step, lesson) {
  if (step.targetType === 'word') return lesson.words.find(w => w.id === step.targetId);
  if (step.targetType === 'chunk') return lesson.passage.chunks.find(c => c.id === step.targetId);
  return lesson.passage;
}

function buildVoicePrompt(step, target = {}) {
  if (step.targetType === 'word') {
    return [
      `Explain the English word "${target.text || ''}" to a Korean elementary student.`,
      `Korean meaning: ${target.meaningKo || ''}`,
      `Example sentence: ${target.example || ''}`,
      'Use simple Korean, read the English word slowly, and ask me to repeat it once.'
    ].join('\n');
  }
  if (step.targetType === 'chunk') {
    return [
      'Explain this English chunk to a Korean elementary student.',
      `Chunk: ${target.text || ''}`,
      `Korean meaning: ${target.meaningKo || ''}`,
      'Read the chunk slowly, explain it in simple Korean, and ask me to repeat it once.'
    ].join('\n');
  }
  return 'Explain this lesson in simple Korean and ask one short speaking practice question.';
}

function buildChatGptUrl(prompt) {
  return `https://chatgpt.com/?q=${encodeURIComponent(prompt)}`;
}

function getVoiceGatewaySession(lessonId, stepId) {
  return state.voiceGateway?.[lessonId]?.[stepId] || null;
}

function setVoiceGatewaySession(lessonId, stepId, session) {
  state.voiceGateway[lessonId] = state.voiceGateway[lessonId] || {};
  state.voiceGateway[lessonId][stepId] = session;
}

function openVoiceGateway(lesson, step, target) {
  const prompt = buildVoicePrompt(step, target);
  const url = buildChatGptUrl(prompt);
  const opened = window.open(url, '_blank', 'noopener');
  const session = {
    status: opened ? 'opened' : 'blocked',
    prompt,
    url,
    targetType: step.targetType,
    targetId: step.targetId,
    text: target?.text || '',
    openedAt: new Date().toISOString()
  };
  setVoiceGatewaySession(lesson.lessonId, step.id, session);
  copyText(prompt).then(copied => {
    if (opened && copied) toast('ChatGPT를 열고 프롬프트를 복사했습니다.');
    else if (opened) toast('ChatGPT를 열었습니다. 화면의 프롬프트를 사용하세요.');
    else if (copied) toast('프롬프트를 복사했습니다. 화면의 ChatGPT 링크를 누르세요.');
    else toast('화면의 프롬프트와 ChatGPT 링크를 사용하세요.');
  });
  return session;
}

async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (error) {
    return false;
  }
  return false;
}

function highlightWords(text, wordIds, lesson) {
  let html = escapeHtml(text);
  wordIds.forEach(id => {
    const word = lesson.words.find(w => w.id === id);
    if (!word) return;
    const re = new RegExp(`\\b${escapeRegExp(word.text)}\\b`, 'gi');
    html = html.replace(re, match => `<mark>${match}</mark>`);
  });
  return html;
}

function speak(text) {
  if ('speechSynthesis' in window) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = 0.82;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }
}

function toast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove('show'), 1900);
}

function formatTime(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
}

function traceContractExample() {
  return {
    studentId: 'demo_student_01',
    lessonId: 'u01_restaurant',
    stepId: 's3',
    actions: [
      { at: 'ISO_DATE', action: 'step_visit', detail: { stepType: 'similar_word_card' } },
      { at: 'ISO_DATE', action: 'answer_submit', detail: { selected: 'tasty', correct: true } }
    ],
    result: { kind: 'Scored', completed: true, score: 1, maxScore: 1 }
  };
}

function safeParse(value, fallback) {
  try { return value == null ? fallback : JSON.parse(value); }
  catch { return fallback; }
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
  }[char]));
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

bootstrap();
