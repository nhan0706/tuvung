// ==================== VOCABULARY DATA ====================
const vocabularySets = {
    topic1: [
        { en: "fence", vi: "hàng rào" },
        { en: "wear", vi: "mặc, đeo, mang" },
        { en: "arrange", vi: "sắp xếp" },
        { en: "shovel", vi: "cái xẻng" },
        { en: "water", vi: "tưới" },
        { en: "gloves", vi: "găng tay" },
        { en: "polish", vi: "đánh bóng" },
        { en: "display", vi: "trưng bày" },
        { en: "try on", vi: "thử đồ" },
        { en: "pair", vi: "đôi" },
        { en: "boots", vi: "ủng" },
        { en: "type", vi: "đánh máy" },
        { en: "review", vi: "xem xét, đọc, tìm hiểu" },
        { en: "put on", vi: "mặc vào, đeo vào" },
        { en: "glasses", vi: "kính" },
        { en: "fix", vi: "sửa" },
        { en: "sign (n)", vi: "dấu hiệu" },
        { en: "sign (v)", vi: "ra hiệu / ký" },
        { en: "stare", vi: "nhìn chằm chằm" },
        { en: "load", vi: "sắp xếp" },
        { en: "package", vi: "gói hàng" },
        { en: "carry", vi: "mang vác" },
        { en: "tray", vi: "cái khay" },
        { en: "presentation", vi: "bài thuyết trình" },
        { en: "apron", vi: "tạp dề" },
        { en: "chop", vi: "chặt" },
        { en: "boil", vi: "đun sôi" },
        { en: "stove", vi: "lò, bếp" },
        { en: "scenery", vi: "cảnh" },
        { en: "lean against", vi: "dựa vào" },
        // New additions from Trang 1
        { en: "row", vi: "hàng dài, theo hàng" },
        { en: "paint", vi: "sơn" },
        { en: "sweep", vi: "quét" },
        { en: "fold", vi: "gấp, xếp" },
        { en: "frame", vi: "khung" },
        { en: "sign", vi: "biển báo" },
        { en: "stack", vi: "xếp chồng" },
        { en: "push / pull", vi: "đẩy / kéo" },
        { en: "meal", vi: "bữa ăn" },
        { en: "refrigerator", vi: "tủ lạnh" },
        { en: "counter", vi: "quầy" },
        { en: "pot", vi: "nồi, đất" },
        { en: "race", vi: "cuộc đua" },
        { en: "athletic field", vi: "sân tập / sân đấu" },
        { en: "lawn", vi: "bãi cỏ" },
        { en: "mower", vi: "máy cắt cỏ" }
    ],
    topic2: [
        { en: "board (v)", vi: "lên xuống phương tiện giao thông" },
        { en: "subway", vi: "tàu điện" },
        { en: "platform", vi: "chỗ đợi tàu" },
        { en: "equipment", vi: "thiết bị" },
        { en: "safety helmet", vi: "mũ bảo hộ" },
        { en: "suitcase", vi: "va li" },
        { en: "hang", vi: "treo" },
        { en: "surround", vi: "bao vây" },
        { en: "curtain", vi: "rèm cửa" },
        { en: "park (v)", vi: "đậu xe" },
        { en: "vase", vi: "bình hoa" },
        { en: "plate", vi: "đĩa" },
        { en: "line up", vi: "xếp hàng" },
        { en: "ceiling", vi: "trần nhà" },
        { en: "attach", vi: "đính, gắn" },
        { en: "arrange", vi: "sắp xếp" },
        { en: "basket", vi: "túi, giỏ" },
        { en: "hold", vi: "giữ" },
        { en: "furniture", vi: "đồ nội thất" },
        { en: "pointing", vi: "chỉ" },
        { en: "shelf", vi: "cái kệ" },
        { en: "cart", vi: "xe đẩy" },
        { en: "pushing", vi: "đẩy" },
        { en: "railing", vi: "lan can" },
        { en: "binoculars", vi: "ống nhòm" },
        { en: "rest", vi: "nghỉ ngơi" },
        { en: "cashier", vi: "thu ngân" },
        { en: "cafeteria", vi: "nhà ăn" },
        { en: "hand (v)", vi: "đưa" },
        { en: "hand in", vi: "nộp" },
        { en: "sleeve", vi: "tay áo" },
        { en: "hammer", vi: "cây búa" },
        { en: "nail", vi: "cây đinh" },
        { en: "roll", vi: "cuộn, lăn" },
        { en: "gesture", vi: "cử chỉ, ra hiệu" },
        { en: "file", vi: "hồ sơ" },
        // New additions from Trang 2
        { en: "stock (n)", vi: "hàng hóa / cổ phiếu" },
        { en: "stock (v)", vi: "chất thêm hàng vào / lên" },
        { en: "grocery store", vi: "cửa hàng tạp hóa" },
        { en: "groceries", vi: "hàng tạp hóa" },
        { en: "tag", vi: "tem giá" },
        { en: "seat (n)", vi: "chỗ ngồi" },
        { en: "seat (v)", vi: "xếp chỗ" },
        { en: "occupy", vi: "chiếm" },
        { en: "waitress / waiter", vi: "nữ phục vụ / nam phục vụ" },
        { en: "serve", vi: "phục vụ (serving (n): phần ăn)" },
        { en: "crosswalk", vi: "vạch qua đường" },
        { en: "pedestrian", vi: "người đi bộ" },
        { en: "cross", vi: "băng qua" },
        { en: "toll gate", vi: "trạm thu phí" }
    ],
    topic3: [
        // New additions from Trang 3
        { en: "treadmill", vi: "máy chạy bộ" },
        { en: "machine", vi: "máy" },
        { en: "place (v)", vi: "đặt" },
        { en: "wall", vi: "tường" },
        { en: "trim", vi: "cắt, tỉa" },
        { en: "row", vi: "hàng" },
        { en: "cross", vi: "băng qua" },
        { en: "column", vi: "cột" },
        { en: "station", vi: "ga / trạm" },
        { en: "bridge", vi: "cây cầu" },
        { en: "passenger", vi: "hành khách" },
        { en: "train track", vi: "đường tàu chạy" }
    ],
    topic4: [
        { en: "cabinet", vi: "tủ" },
        { en: "staple (v)", vi: "bấm ghim" },
        { en: "saw (n, v)", vi: "cưa" },
        { en: "lift", vi: "nâng/nhấc" },
        { en: "toolbox", vi: "hộp đựng dụng cụ" },
        { en: "suspend", vi: "treo" },
        { en: "shade", vi: "bóng mát" },
        { en: "courtyard", vi: "sân" },
        { en: "button", vi: "nút" },
        { en: "gloves", vi: "bao tay" },
        { en: "lab coat", vi: "áo khoác phòng thí nghiệm" },
        { en: "hook", vi: "móc treo" },
        { en: "pick", vi: "nhặt" },
        { en: "pier", vi: "bến tàu" },
        { en: "backpack", vi: "ba lô" },
        { en: "purse", vi: "ví nữ" },
        { en: "rug", vi: "thảm" },
        { en: "install", vi: "cài đặt, lắp đặt" },
        { en: "mop", vi: "lau chùi, lau nhà" },
        { en: "tear", vi: "xé (quá khứ phân từ: torn)" },
        { en: "rake", vi: "cào (rác, lá cây)" },
        { en: "bin", vi: "thùng rác" },
        { en: "ladder", vi: "cái thang" },
        { en: "plank", vi: "tấm ván/thanh gỗ" },
        { en: "rope", vi: "dây thừng" },
        { en: "pole", vi: "cái cột" },
        { en: "plug", vi: "cắm dây (điện)" },
        { en: "cord", vi: "dây cắm/dây điện" },
        { en: "coffee mug", vi: "cốc cà phê" }
    ],
    topic5: [
        { en: "fund-raising", vi: "gây quỹ" },
        { en: "pharmacy", vi: "hiệu thuốc / nhà thuốc" },
        { en: "take notes at a meeting", vi: "ghi biên bản (ghi chép trong cuộc họp)" },
        { en: "hire", vi: "thuê / tuyển dụng (mướn người)" },
        { en: "replace", vi: "thay thế" },
        { en: "budget", vi: "ngân quỹ / ngân sách" },
        { en: "leave – left – left", vi: "rời đi; để lại" },
        { en: "proposal", vi: "đề xuất / bản đề xuất" },
        { en: "present (v)", vi: "trình bày, thuyết trình, giới thiệu" },
        { en: "present (n)", vi: "món quà" },
        { en: "approve", vi: "phê duyệt, chấp thuận" },
        { en: "approval", vi: "sự phê duyệt, sự chấp thuận" },
        { en: "repair", vi: "sửa chữa" },
        { en: "exhibition", vi: "buổi triển lãm / cuộc triển lãm" },
        { en: "salary", vi: "lương (thường là lương theo tháng)" },
        { en: "stoplight", vi: "đèn giao thông" },
        { en: "in charge of", vi: "phụ trách, chịu trách nhiệm về" },
        { en: "authorize", vi: "cấp quyền, ủy quyền, cho phép" },
        { en: "elevator", vi: "thang máy" },
        { en: "advertising agency", vi: "công ty quảng cáo" },
        { en: "travel agency", vi: "công ty du lịch / đại lý du lịch" },
        { en: "sample", vi: "mẫu, hàng mẫu" }
    ]
};

// Generate unique "all" topic vocabulary
vocabularySets.all = [];
const seenEn = new Set();
[...vocabularySets.topic1, ...vocabularySets.topic2, ...vocabularySets.topic3, ...vocabularySets.topic4, ...vocabularySets.topic5].forEach(w => {
    if (!seenEn.has(w.en.toLowerCase())) {
        seenEn.add(w.en.toLowerCase());
        vocabularySets.all.push(w);
    }
});

// Set default active vocabulary (Topic 5 as requested by user's new list)
let vocabulary = [...vocabularySets.topic5];

// ==================== STATE ====================
let totalScore = 0;
let flashcardIndex = 0;
let flashcardDeck = [...vocabulary];
let quizQuestions = [];
let quizIndex = 0;
let quizCorrect = 0;
let quizWrong = 0;
let matchTimer = null;
let matchSeconds = 0;
let matchPairsFound = 0;
let matchSelected = null;

// ==================== UTILITY ====================
function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function speak(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US';
        u.rate = 0.85;
        window.speechSynthesis.speak(u);
    }
}

function updateScore(pts) {
    totalScore += pts;
    if (totalScore < 0) totalScore = 0;
    document.getElementById('score-display').textContent = totalScore + ' điểm';
    const badge = document.getElementById('stats-badge');
    badge.style.transform = 'scale(1.15)';
    setTimeout(() => badge.style.transform = 'scale(1)', 200);
}

function updateSubtitles() {
    const subtitle = document.querySelector('#wordlist-section .section-subtitle');
    if (subtitle) {
        subtitle.textContent = `Tất cả ${vocabulary.length} từ vựng để ôn tập`;
    }
}

// ==================== NAVIGATION & TOPIC ====================
function changeTopic(topicKey) {
    if (!vocabularySets[topicKey]) return;
    vocabulary = [...vocabularySets[topicKey]];
    
    // Reset/update state
    flashcardIndex = 0;
    flashcardDeck = [...vocabulary];
    
    // Re-render
    renderFlashcard();
    updateSubtitles();
    
    const activeBtn = document.querySelector('.nav-btn.active');
    if (activeBtn) {
        const mode = activeBtn.dataset.mode;
        if (mode === 'quiz') initQuiz();
        if (mode === 'match') initMatch();
        if (mode === 'wordlist') renderWordList();
    }
}

document.getElementById('topic-select').addEventListener('change', (e) => {
    changeTopic(e.target.value);
});

document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const mode = btn.dataset.mode;
        document.querySelectorAll('.mode-section').forEach(s => s.classList.remove('active'));
        document.getElementById(mode + '-section').classList.add('active');

        if (mode === 'quiz') initQuiz();
        if (mode === 'match') initMatch();
        if (mode === 'wordlist') renderWordList();
    });
});

// ==================== FLASHCARD ====================
function renderFlashcard() {
    const word = flashcardDeck[flashcardIndex];
    document.getElementById('card-english').textContent = word.en;
    document.getElementById('card-vietnamese').textContent = word.vi;
    document.getElementById('flashcard').classList.remove('flipped');
    document.getElementById('flashcard-progress-text').textContent =
        (flashcardIndex + 1) + ' / ' + flashcardDeck.length;
    const pct = ((flashcardIndex + 1) / flashcardDeck.length) * 100;
    document.getElementById('flashcard-progress-fill').style.width = pct + '%';
}

document.getElementById('flashcard').addEventListener('click', function () {
    this.classList.toggle('flipped');
    if (this.classList.contains('flipped')) {
        speak(flashcardDeck[flashcardIndex].en);
    }
});

document.getElementById('flashcard').addEventListener('keydown', function (e) {
    if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        this.click();
    }
});

document.getElementById('flashcard-prev').addEventListener('click', () => {
    flashcardIndex = (flashcardIndex - 1 + flashcardDeck.length) % flashcardDeck.length;
    renderFlashcard();
});

document.getElementById('flashcard-next').addEventListener('click', () => {
    flashcardIndex = (flashcardIndex + 1) % flashcardDeck.length;
    renderFlashcard();
});

document.getElementById('btn-know').addEventListener('click', () => {
    updateScore(5);
    flashcardIndex = (flashcardIndex + 1) % flashcardDeck.length;
    renderFlashcard();
});

document.getElementById('btn-learning').addEventListener('click', () => {
    flashcardIndex = (flashcardIndex + 1) % flashcardDeck.length;
    renderFlashcard();
});

document.getElementById('btn-shuffle').addEventListener('click', () => {
    flashcardDeck = shuffle(flashcardDeck);
    flashcardIndex = 0;
    renderFlashcard();
});

// Keyboard nav
document.addEventListener('keydown', (e) => {
    const active = document.querySelector('.mode-section.active');
    if (!active || active.id !== 'flashcard-section') return;
    if (e.key === 'ArrowLeft') document.getElementById('flashcard-prev').click();
    if (e.key === 'ArrowRight') document.getElementById('flashcard-next').click();
});

renderFlashcard();
updateSubtitles();

// ==================== QUIZ ====================
const QUIZ_COUNT = 10;

function initQuiz() {
    quizIndex = 0;
    quizCorrect = 0;
    quizWrong = 0;
    document.getElementById('quiz-correct').textContent = '0';
    document.getElementById('quiz-wrong').textContent = '0';
    document.getElementById('quiz-card').classList.remove('hidden');
    document.getElementById('quiz-result').classList.add('hidden');
    quizQuestions = shuffle(vocabulary).slice(0, QUIZ_COUNT);
    renderQuizQuestion();
}

function renderQuizQuestion() {
    if (quizIndex >= quizQuestions.length) {
        showQuizResult();
        return;
    }
    const q = quizQuestions[quizIndex];
    const isEnToVi = Math.random() > 0.5;
    const dirEl = document.getElementById('quiz-direction');
    const qEl = document.getElementById('quiz-question');
    const optEl = document.getElementById('quiz-options');

    if (isEnToVi) {
        dirEl.textContent = 'Nghĩa tiếng Việt của từ:';
        qEl.textContent = q.en;
    } else {
        dirEl.textContent = 'Từ tiếng Anh có nghĩa:';
        qEl.textContent = q.vi;
    }

    // Build options
    let options = [q];
    const others = vocabulary.filter(w => w.en !== q.en);
    const shuffledOthers = shuffle(others);
    for (let i = 0; i < 3 && i < shuffledOthers.length; i++) {
        options.push(shuffledOthers[i]);
    }
    options = shuffle(options);

    optEl.innerHTML = '';
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option';
        btn.textContent = isEnToVi ? opt.vi : opt.en;
        btn.dataset.correct = (opt.en === q.en) ? 'true' : 'false';
        btn.addEventListener('click', handleQuizAnswer);
        optEl.appendChild(btn);
    });

    document.getElementById('quiz-current').textContent = (quizIndex + 1) + '/' + quizQuestions.length;
    const pct = ((quizIndex) / quizQuestions.length) * 100;
    document.getElementById('quiz-progress-fill').style.width = pct + '%';
}

function handleQuizAnswer(e) {
    const btn = e.currentTarget;
    const allBtns = document.querySelectorAll('.quiz-option');
    allBtns.forEach(b => b.classList.add('disabled'));

    if (btn.dataset.correct === 'true') {
        btn.classList.add('correct');
        quizCorrect++;
        updateScore(10);
        document.getElementById('quiz-correct').textContent = quizCorrect;
    } else {
        btn.classList.add('wrong');
        quizWrong++;
        document.getElementById('quiz-wrong').textContent = quizWrong;
        allBtns.forEach(b => {
            if (b.dataset.correct === 'true') b.classList.add('correct');
        });
    }

    quizIndex++;
    const pct = (quizIndex / quizQuestions.length) * 100;
    document.getElementById('quiz-progress-fill').style.width = pct + '%';

    setTimeout(renderQuizQuestion, 1000);
}

function showQuizResult() {
    document.getElementById('quiz-card').classList.add('hidden');
    document.getElementById('quiz-result').classList.remove('hidden');
    document.getElementById('result-score').textContent = quizCorrect + '/' + quizQuestions.length;

    const pct = quizCorrect / quizQuestions.length;
    if (pct === 1) {
        document.getElementById('result-icon').textContent = '🎉';
        document.getElementById('result-title').textContent = 'Xuất sắc!';
        document.getElementById('result-message').textContent = 'Bạn đã trả lời đúng tất cả!';
    } else if (pct >= 0.7) {
        document.getElementById('result-icon').textContent = '👏';
        document.getElementById('result-title').textContent = 'Tốt lắm!';
        document.getElementById('result-message').textContent = 'Hãy tiếp tục ôn tập để hoàn thiện hơn!';
    } else {
        document.getElementById('result-icon').textContent = '💪';
        document.getElementById('result-title').textContent = 'Cố gắng thêm!';
        document.getElementById('result-message').textContent = 'Hãy xem lại flashcard và thử lại nhé!';
    }
}

document.getElementById('btn-restart-quiz').addEventListener('click', initQuiz);

// ==================== MATCH GAME ====================
const MATCH_PAIRS = 8;

function initMatch() {
    matchPairsFound = 0;
    matchSelected = null;
    matchSeconds = 0;
    if (matchTimer) clearInterval(matchTimer);

    document.getElementById('match-grid').classList.remove('hidden');
    document.getElementById('match-complete').classList.add('hidden');
    document.getElementById('match-timer').textContent = '0:00';
    document.getElementById('match-pairs-count').textContent = '0';
    document.getElementById('match-pairs-total').textContent = MATCH_PAIRS;

    const pairs = shuffle(vocabulary).slice(0, MATCH_PAIRS);
    const cards = [];
    pairs.forEach(p => {
        cards.push({ text: p.en, pairId: p.en, type: 'en' });
        cards.push({ text: p.vi, pairId: p.en, type: 'vi' });
    });
    const shuffled = shuffle(cards);

    const grid = document.getElementById('match-grid');
    grid.innerHTML = '';
    shuffled.forEach((c, i) => {
        const btn = document.createElement('button');
        btn.className = 'match-card';
        btn.textContent = c.text;
        btn.dataset.pairId = c.pairId;
        btn.dataset.type = c.type;
        btn.dataset.index = i;
        btn.addEventListener('click', handleMatchClick);
        grid.appendChild(btn);
    });

    matchTimer = setInterval(() => {
        matchSeconds++;
        const m = Math.floor(matchSeconds / 60);
        const s = matchSeconds % 60;
        document.getElementById('match-timer').textContent = m + ':' + String(s).padStart(2, '0');
    }, 1000);
}

function handleMatchClick(e) {
    const card = e.currentTarget;
    if (card.classList.contains('matched') || card.classList.contains('selected')) return;

    if (!matchSelected) {
        matchSelected = card;
        card.classList.add('selected');
    } else {
        if (matchSelected.dataset.pairId === card.dataset.pairId && matchSelected.dataset.type !== card.dataset.type) {
            // Correct match
            card.classList.add('matched');
            matchSelected.classList.remove('selected');
            matchSelected.classList.add('matched');
            matchSelected = null;
            matchPairsFound++;
            updateScore(15);
            document.getElementById('match-pairs-count').textContent = matchPairsFound;

            if (matchPairsFound >= MATCH_PAIRS) {
                clearInterval(matchTimer);
                setTimeout(() => {
                    document.getElementById('match-grid').classList.add('hidden');
                    document.getElementById('match-complete').classList.remove('hidden');
                    const m = Math.floor(matchSeconds / 60);
                    const s = matchSeconds % 60;
                    document.getElementById('match-final-time').textContent = m + ':' + String(s).padStart(2, '0');
                }, 500);
            }
        } else {
            // Wrong match
            card.classList.add('wrong-match');
            matchSelected.classList.add('wrong-match');
            const prev = matchSelected;
            matchSelected = null;
            setTimeout(() => {
                card.classList.remove('wrong-match');
                prev.classList.remove('wrong-match', 'selected');
            }, 500);
        }
    }
}

document.getElementById('btn-restart-match').addEventListener('click', initMatch);

// ==================== WORD LIST ====================
function renderWordList(filter = '') {
    const grid = document.getElementById('wordlist-grid');
    grid.innerHTML = '';
    const filtered = vocabulary.filter(w =>
        w.en.toLowerCase().includes(filter.toLowerCase()) ||
        w.vi.toLowerCase().includes(filter.toLowerCase())
    );
    filtered.forEach((w, i) => {
        const card = document.createElement('div');
        card.className = 'word-card';
        card.innerHTML = `
            <span class="word-num">${i + 1}</span>
            <div class="word-info">
                <div class="word-en">${w.en}</div>
                <div class="word-vi">${w.vi}</div>
            </div>
            <button class="speak-btn" title="Phát âm" aria-label="Phát âm ${w.en}">🔊</button>
        `;
        card.querySelector('.speak-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            speak(w.en);
        });
        grid.appendChild(card);
    });
}

document.getElementById('search-input').addEventListener('input', (e) => {
    renderWordList(e.target.value);
});
