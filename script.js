let score = 0;
let currentStep = 0;
let next = null;

const steps = {
  start: {
    text: "What is your FIRST step in planning this fractions lesson?",
    choices: [
      {
        text: "Find a fun fractions activity online",
        next: "misstep1",
        correct: false,
        feedback: "❌ Starting with activities skips the core of backward design."
      },
      {
        text: "Identify what students should understand about fractions",
        next: "stage2",
        correct: true,
        feedback: "✅ Correct! Backward design begins with identifying desired results."
      }
    ]
  },

  misstep1: {
    text: "You found a fun activity, but you're unsure what students should learn. What do you do now?",
    choices: [
      {
        text: "Go back and identify learning goals",
        next: "stage2",
        correct: true,
        feedback: "✅ Good recovery—clarifying goals is essential."
      },
      {
        text: "Keep planning more activities",
        next: "end_bad",
        correct: false,
        feedback: "❌ Without clear goals, your lesson lacks direction."
      }
    ]
  },

  stage2: {
    text: "Now that you have goals, what is your NEXT step?",
    choices: [
      {
        text: "Plan daily lessons",
        next: "misstep2",
        correct: false,
        feedback: "❌ Not yet—UbD requires assessment before instruction."
      },
      {
        text: "Design an assessment aligned to your goals",
        next: "stage3",
        correct: true,
        feedback: "✅ Correct! Stage 2 focuses on assessment evidence."
      }
    ]
  },

  misstep2: {
    text: "You planned lessons, but aren't sure how to measure understanding. What now?",
    choices: [
      {
        text: "Create an assessment aligned to your goals",
        next: "stage3",
        correct: true,
        feedback: "✅ Good correction—assessment should guide instruction."
      },
      {
        text: "Continue teaching and assess at the end",
        next: "end_bad",
        correct: false,
        feedback: "❌ Waiting too long to assess leads to misalignment."
      }
    ]
  },

  stage3: {
    text: "You want students to deeply understand fractions. Which assessment is BEST?",
    choices: [
      {
        text: "A worksheet with fraction definitions",
        next: "misstep3",
        correct: false,
        feedback: "❌ This only measures recall, not understanding."
      },
      {
        text: "A task where students explain fractions using real-world examples",
        next: "instruction",
        correct: true,
        feedback: "✅ Excellent—this measures understanding and application."
      }
    ]
  },

  misstep3: {
    text: "Your assessment focuses on recall. What should you revise?",
    choices: [
      {
        text: "Make the assessment more application-based",
        next: "instruction",
        correct: true,
        feedback: "✅ Good revision—UbD emphasizes transfer and understanding."
      },
      {
        text: "Keep it the same",
        next: "end_bad",
        correct: false,
        feedback: "❌ This limits students' ability to demonstrate understanding."
      }
    ]
  },

  instruction: {
    text: "Now it's time to plan instruction. What is the BEST approach?",
    choices: [
      {
        text: "Lecture about fractions and assign practice problems",
        next: "end_ok",
        correct: false,
        feedback: "⚠️ This may not fully support deep understanding."
      },
      {
        text: "Use hands-on fraction models and real-world problem-solving tasks",
        next: "end_good",
        correct: true,
        feedback: "✅ Great choice—this supports conceptual understanding."
      }
    ]
  },

  end_good: {
    text: "🎉 Your lesson is well-aligned with backward design! Students are likely to achieve deep understanding.",
    choices: []
  },

  end_ok: {
    text: "👍 Your lesson works, but could better align with deeper understanding goals.",
    choices: []
  },

  end_bad: {
    text: "❌ Your lesson lacks alignment. Consider revisiting backward design principles.",
    choices: []
  }
};

function renderStep(stepKey) {
  const step = steps[stepKey];
  const container = document.getElementById("scenario");

  container.innerHTML = `<p><strong>${step.text}</strong></p>`;

  step.choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.innerText = choice.text;

    btn.onclick = () => handleChoice(choice);

    container.appendChild(btn);
  });
}

function handleChoice(choice) {
  if (choice.correct) score++;

  next = choice.next;

  showPopup(choice.feedback);

  document.getElementById("score").innerText = `Score: ${score}`;
}

function showPopup(text) {
  document.getElementById("popup-text").innerText = text;
  document.getElementById("popup").classList.remove("hidden");
}

function nextStep() {
  document.getElementById("popup").classList.add("hidden");

  if (next) {
    renderStep(next);
  }
}

renderStep("start");