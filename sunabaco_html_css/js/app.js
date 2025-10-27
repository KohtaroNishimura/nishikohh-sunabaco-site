document.addEventListener("DOMContentLoaded", () => {
    const navToggle = document.querySelector(".nav-toggle");
    const siteNav = document.querySelector(".site-nav");

    if (navToggle && siteNav) {
        navToggle.addEventListener("click", () => {
            const isOpen = siteNav.classList.toggle("is-open");
            navToggle.setAttribute("aria-expanded", String(isOpen));
        });

        siteNav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                if (siteNav.classList.contains("is-open")) {
                    siteNav.classList.remove("is-open");
                    navToggle.setAttribute("aria-expanded", "false");
                }
            });
        });
    }

    const quiz = document.querySelector("[data-quiz]");
    if (!quiz) {
        return;
    }

    const submitButton = quiz.querySelector("[data-quiz-submit]");
    const resetButton = quiz.querySelector("[data-quiz-reset]");
    const resultElement = quiz.querySelector("[data-quiz-result]");
    const questionElements = Array.from(quiz.querySelectorAll(".quiz__item"));

    const ANSWERS = [
        {
            value: "3年半ぶり",
            correct: "正解！ にしこうは3年半ぶりの再受講でSUNABACOに戻ってきました。",
            incorrect: "正解は「3年半ぶり」です。久しぶりの受講で基礎から学び直します。",
        },
        {
            value: "メタ認知アンラーニング",
            correct: "その通り！ メタ認知とアンラーニングを通じて自分の強みを見直そうとしています。",
            incorrect: "キーワードは「メタ認知」と「アンラーニング」です。学び直しの核となるテーマでしたね。",
        },
        {
            value: "1000人",
            correct: "目標はフォロワー1,000人！ 日々の発信で“メディアを扱う者としての人権（笑）”を取りにいきます。",
            incorrect: "正解は「1,000人」です。Twitterでの発信を継続して目標達成を目指しています。",
        },
    ];

    if (submitButton) {
        submitButton.addEventListener("click", () => {
            let correctCount = 0;
            let unansweredCount = 0;

            questionElements.forEach((questionElement, index) => {
                const selected = questionElement.querySelector("input:checked");
                const feedback = questionElement.querySelector("[data-feedback]");

                if (!feedback) {
                    return;
                }

                if (!selected) {
                    unansweredCount += 1;
                    feedback.hidden = false;
                    feedback.textContent = "選択肢を選んでください。";
                    feedback.dataset.state = "unanswered";
                    return;
                }

                const answer = ANSWERS[index];

                if (selected.value === answer.value) {
                    correctCount += 1;
                    feedback.textContent = answer.correct;
                    feedback.dataset.state = "correct";
                } else {
                    feedback.textContent = answer.incorrect;
                    feedback.dataset.state = "incorrect";
                }

                feedback.hidden = false;
            });

            if (resultElement) {
                resultElement.hidden = false;

                if (unansweredCount > 0) {
                    resultElement.textContent = `未回答の設問があります（${unansweredCount}問）。すべて回答してから採点してください。`;
                } else {
                    resultElement.textContent = `${questionElements.length}問中${correctCount}問正解です。よくできました！`;
                }
            }
        });
    }

    if (resetButton && resultElement) {
        resetButton.addEventListener("click", () => {
            questionElements.forEach((questionElement) => {
                questionElement
                    .querySelectorAll("input[type=\"radio\"]")
                    .forEach((input) => {
                        input.checked = false;
                    });

                const feedback = questionElement.querySelector("[data-feedback]");
                if (feedback) {
                    feedback.hidden = true;
                    feedback.textContent = "";
                    delete feedback.dataset.state;
                }
            });

            resultElement.hidden = true;
            resultElement.textContent = "";
        });
    }
});
