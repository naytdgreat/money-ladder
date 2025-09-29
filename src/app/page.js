"use client";
import "./styles.css";
import { useState, useEffect, useRef } from "react";
import Backdrop from "./components/backdrop";
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";
import VolumeUpOutlinedIcon from "@mui/icons-material/VolumeUpOutlined";
import VolumeOffOutlinedIcon from "@mui/icons-material/VolumeOffOutlined";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import ItemTwo from "./components/itemTwo";

const MoneyLadder = () => {
  const dropdownRef = useRef(null);
  const linkRef = useRef(null);

  const questions = [
    {
      id: 1,
      question:
        "On what date did Nigeria gain its independence from British colonial rule?",
      open: false,
    },
    {
      id: 2,
      question:
        "Who was the Prime Minister of Nigeria at the time of independence?",
      open: false,
    },
    {
      id: 3,
      question:
        "What is the title of Nigeria's national anthem, and who composed the music?",
      open: false,
    },
    {
      id: 4,
      question: "What are the three main ethnic groups in Nigeria?",
      open: false,
    },
    {
      id: 5,
      question:
        "Which Nigerian city was the capital before it was moved to Abuja in 1991?",
      open: false,
    },
    {
      id: 6,
      question:
        "What do the two green bands and the white band on the Nigerian flag represent?",
      open: false,
    },
    {
      id: 7,
      question:
        "Name the first Nigerian to hold the position of President of the United Nations General Assembly.",
      open: false,
    },
    {
      id: 8,
      question:
        "What was the name of the first television station in Africa, which began broadcasting in Nigeria?",
      open: false,
    },
    {
      id: 9,
      question:
        "Which Nigerian Nobel Laureate won the prize in Literature, and in what year?",
      open: false,
    },
    {
      id: 10,
      question:
        "What is the name of the policy introduced in the 1970s to promote the participation of Nigerians in the management of the economy?",
      open: false,
    },
    {
      id: 11,
      question:
        "Which major river, known for its delta region, is a significant geographical and economic feature of Nigeria?",
      open: false,
    },
    {
      id: 12,
      question: "Who designed the Nigerian flag?",
      open: false,
    },
    {
      id: 13,
      question:
        "What was the name of the first constitution of Nigeria as an independent nation?",
      open: false,
    },
    {
      id: 14,
      question: "Which Nigerian city is known as the 'Centre of Excellence'?",
      open: false,
    },
    {
      id: 15,
      question:
        "Name the first Nigerian to win an Olympic gold medal, and the sport in which they won it.",
      open: false,
    },
    {
      id: 16,
      question: "What does the eagle on the Nigerian coat of arms represent?",
      open: false,
    },
    {
      id: 17,
      question:
        "Which Nigerian literary icon wrote the novel 'Things Fall Apart'?",
      open: false,
    },
    {
      id: 18,
      question:
        "In what year did Nigeria become a republic, cutting ties with the British monarchy?",
      open: false,
    },
    {
      id: 19,
      question: "What is the motto of Nigeria?",
      open: false,
    },
    {
      id: 20,
      question:
        "Name the three women who were instrumental in the Aba Women's Riot of 1929.",
      open: false,
    },
  ];

  const boxBackgrounds = [
    "/images/1.png",
    "/images/2.png",
    "/images/3.png",
    "/images/4.png",
    "/images/5.png",
  ];

  const [displayWinner, setDisplayWinner] = useState(false);
  const [items, setItems] = useState(questions);
  const [boxBackgroundsMap, setBoxBackgroundsMap] = useState({});
  const lightOverlayBg = "/images/overlay-light.png";
  const darkOverlayBg = "/images/overlay-dark.png";
  const [overlayBg, setOverlayBg] = useState(lightOverlayBg);
  const [isZoomed, setIsZoomed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const timerRef = useRef(null);
  const [disableSound, setDisableSound] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [hideIntro, setHideIntro] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [displayMoreFunctions, setDisplayMoreFunctions] = useState(false);
  const mainRef = useRef(null);
  const headerRef = useRef(null);
  const footerRef = useRef(null);
  const finalLevelRef = useRef(0);
  const [gameEnded, setGameEnded] = useState(false);

  // Timer logic
  // Add these constants near the top of your component
  const FULL_DASH_ARRAY = 283;
  const WARNING_THRESHOLD = 10;
  const ALERT_THRESHOLD = 5;

  const COLOR_CODES = {
    info: {
      color: "green",
    },
    warning: {
      color: "orange",
      threshold: WARNING_THRESHOLD,
    },
    alert: {
      color: "red",
      threshold: ALERT_THRESHOLD,
    },
  };

  // Add this state
  const [remainingPathColor, setRemainingPathColor] = useState(
    COLOR_CODES.info.color
  );

  // Update your timer useEffect
  useEffect(() => {
    if (timeLeft > 0 && isTimerRunning) {
      timerRef.current = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
        setRemainingPathColor(getRemainingPathColor(timeLeft - 1));
        setCircleDasharray(timeLeft - 1);
      }, 1000);

      const tickSound = new Audio("/sounds/clocktick.mp3");
      tickSound.play();
    } else if (timeLeft === 0 && isTimerRunning) {
      setIsTimerRunning(false);
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [timeLeft, isTimerRunning]);

  // Add these helper functions
  const getRemainingPathColor = (timeLeft) => {
    if (timeLeft <= ALERT_THRESHOLD) {
      return COLOR_CODES.alert.color;
    } else if (timeLeft <= WARNING_THRESHOLD) {
      return COLOR_CODES.warning.color;
    }
    return COLOR_CODES.info.color;
  };

  const calculateTimeFraction = () => {
    const rawTimeFraction = timeLeft / 15; // 15 is your initial time
    return rawTimeFraction - (1 / 15) * (1 - rawTimeFraction);
  };

  const setCircleDasharray = () => {
    const circleDasharray = `${(
      calculateTimeFraction() * FULL_DASH_ARRAY
    ).toFixed(0)} 283`;
    const path = document.getElementById("base-timer-path-remaining");
    if (path) {
      path.setAttribute("stroke-dasharray", circleDasharray);
    }
  };

  // Update your resetTimer function
  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimeLeft(15);
    setRemainingPathColor(COLOR_CODES.info.color);
    setCircleDasharray();
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // Initialize box backgrounds
  useEffect(() => {
    const backgrounds = {};
    questions.forEach((song) => {
      backgrounds[song.id] =
        boxBackgrounds[Math.floor(Math.random() * boxBackgrounds.length)];
    });
    setBoxBackgroundsMap(backgrounds);
  }, []);

  // Sound settings
  useEffect(() => {
    const savedSoundState = localStorage.getItem("disableSound");
    if (savedSoundState !== null) {
      setDisableSound(JSON.parse(savedSoundState));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("disableSound", JSON.stringify(disableSound));
  }, [disableSound]);

  useEffect(() => {
    document.querySelectorAll("audio, video").forEach((el) => {
      el.muted = disableSound;
    });
    if (window.Howler) window.Howler.mute(disableSound);
  }, [disableSound]);

  const playSound = (src, options = {}) => {
    if (disableSound) return null;
    const { currentTime = 0, volume = 1.0 } = options;
    const audio = new Audio(src);
    audio.muted = disableSound;
    audio.currentTime = currentTime;
    audio.volume = volume;
    audio.play().catch((e) => console.log("Audio play failed:", e));
    return audio;
  };

  const handleHideIntro = () => {
    const drumroll = new Audio("/sounds/drumroll2.mp3");
    drumroll.play();

    if (headerRef.current) {
      headerRef.current.style.transition = "opacity 0.9s ease-out";
      headerRef.current.style.opacity = "0";
    }
    if (footerRef.current) {
      footerRef.current.style.transition = "opacity 0.9s ease-out";
      footerRef.current.style.opacity = "0";
    }

    if (mainRef.current) {
      mainRef.current.style.transition = "transform 0.8s ease-in-out";
      mainRef.current.style.transform = "scale(1.5)";
    }

    setTimeout(() => {
      setHideIntro(true);
      if (mainRef.current) {
        mainRef.current.style.transform = "scale(1)";
      }
    }, 800);
  };

  const toggleMoreFunctions = () => {
    setDisplayMoreFunctions(!displayMoreFunctions);
  };

  const reloadPage = () => {
    window.location.reload();
  };

  const handleDisableSound = () => {
    setDisableSound(!disableSound);
  };

  // Game logic
  const cashPrice = [
    { level: 0, price: 0, active: true },
    { level: 1, price: 50000, active: false },
    { level: 2, price: 100000, active: false },
    { level: 3, price: 200000, active: false },
    { level: 4, price: 500000, active: false },
    { level: 5, price: 750000, active: false },
    { level: 6, price: 1000000, active: false },
    { level: 7, price: 2000000, active: false },
    { level: 8, price: 5000000, active: false },
    { level: 9, price: 7500000, active: false },
    { level: 10, price: 10000000, active: false },
  ];

  const [currentLevel, setCurrentLevel] = useState(0);
  const [contestants, setContestants] = useState([
    { name: "A", points: 0 },
    { name: "B", points: 0 },
  ]);
  const [currentContestant, setCurrentContestant] = useState("A");
  const [displayQuestion, setDisplayQuestion] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [allQuestionsAnswered, setAllQuestionsAnswered] = useState(false);
  const [isShuffling, setIsShuffling] = useState(false);
  const [randomSpinActive, setRandomSpinActive] = useState(false);

  const handleOnItemClick = async (id, event) => {
    if (
      isTimerRunning ||
      isZoomed ||
      isSpinning ||
      items.find((item) => item.id === id)?.open ||
      randomSpinActive
    ) {
      event.stopPropagation();
      return;
    }

    setIsSpinning(true);
    playSound("/sounds/spin2.mp3", { volume: 0.7 });

    const itemElement = event.currentTarget.parentNode;
    if (!itemElement) return;

    itemElement.classList.add("spinning");
    await new Promise((resolve) => setTimeout(resolve, 2000));

    itemElement.classList.remove("spinning");
    itemElement.querySelector(".overlay").classList.add("open");

    setItems((prevItems) =>
      prevItems.map((item) => (item.id === id ? { ...item, open: true } : item))
    );

    const question = questions.find((q) => q.id === id);
    setCurrentQuestion(question);
    setCurrentContestant((prev) => (prev === "A" ? "B" : "A"));
    setDisplayQuestion(true);
    setIsSpinning(false);

    // Start timer when box is opened
    setIsTimerRunning(true);
    setTimeLeft(15);
  };

  const updateLadder = (newLevel) => {
    // Highlight the new level with animation and sound
    const ladderLevels = document.querySelectorAll(".ladder .level");
    if (ladderLevels[11 - newLevel]) {
      ladderLevels[11 - newLevel].classList.add("highlight");
      playSound(
        newLevel > currentLevel
          ? "/sounds/energy-up.mp3"
          : "/sounds/vinyl-stop.mp3",
        { volume: 0.3 }
      );

      setTimeout(() => {
        ladderLevels[10 - newLevel].classList.remove("highlight");
      }, 1000);
    }
    setCurrentLevel(newLevel);
  };

  const handleAnswer = (answer) => {
    // Update contestant points
    setContestants((prevContestants) =>
      prevContestants.map((contestant) =>
        contestant.name === currentContestant
          ? {
              ...contestant,
              points:
                answer === "correct"
                  ? contestant.points + 1
                  : contestant.points,
            }
          : contestant
      )
    );

    // Update cash prize level with animation
    if (answer === "correct") {
      playSound("/sounds/correct.mp3", { volume: 0.5 });
      if (currentLevel < cashPrice.length - 1) {
        const newLevel = currentLevel + 1;
        finalLevelRef.current = newLevel;
        setTimeout(function () {
          updateLadder(newLevel);
        }, 1500);
      }
    } else {
      playSound("/sounds/wrong.mp3", { volume: 0.2 });
      if (currentLevel > 0) {
        const newLevel = currentLevel - 1;
        finalLevelRef.current = newLevel;
        setTimeout(function () {
          updateLadder(newLevel);
        }, 1500);
      }
    }

    setDisplayQuestion(false);
    resetTimer();

    // Check if all questions are answered
    if (items.every((item) => item.open)) {
      setAllQuestionsAnswered(true);
      setGameEnded(true);
      playSound("/sounds/level-up.mp3", { volume: 0.7 });
      setTimeout(function () {
        determineWinner();
      }, 1000);
    }
  };

  const [winningMessage, setWinningMessage] = useState(null);

  const determineWinner = () => {
    const [contestantA, contestantB] = contestants;
    let winner = null;

    if (contestantA.points > contestantB.points) {
      winner = contestantA;
    } else if (contestantB.points > contestantA.points) {
      winner = contestantB;
    }

    const finalLevel = finalLevelRef.current || currentLevel;

    if (winner) {
      setWinningMessage(
        `Contestant ${winner.name} wins with ${
          winner.points
        } points and takes home ₦${cashPrice[
          finalLevel
        ].price.toLocaleString()}!`
      );
    } else {
      setWinningMessage(
        `It's a tie! Both contestants scored ${
          contestantA.points
        } points. Cummulatively winning The prize of ₦${cashPrice[
          finalLevel
        ].price.toLocaleString()} `
      );
    }
    setDisplayWinner(true);
    const drumroll = new Audio("/sounds/applause2.mp3");
    drumroll.play();
  };

  const shuffle = async () => {
    resetTimer();
    setIsShuffling(true);
    setOverlayBg(darkOverlayBg);

    const boxes = document.querySelectorAll(".main-two > .list > div");
    const overlays = document.querySelectorAll(".list > div > .overlay");

    // Only reset overlays for unopened boxes
    overlays.forEach((overlay, index) => {
      if (!items[index].open) {
        overlay.classList.remove("open");
      }
    });

    const numberSpans = document.querySelectorAll(
      ".list > div > .overlay > span"
    );
    numberSpans.forEach((span) => (span.textContent = "?"));

    boxes.forEach((box) => box.classList.add("shuffling"));
    const swipeSound = new Audio("/sounds/swoosh.mp3");

    for (let i = 0; i < 10; i++) {
      swipeSound.currentTime = 0;
      swipeSound.play();

      boxes.forEach((box) => {
        const x = (Math.random() - 0.5) * 50;
        const y = (Math.random() - 0.5) * 50;
        box.style.transition = "transform 0.2s ease-out";
        box.style.transform = `translate(${x}px, ${y}px)`;
      });

      await new Promise((resolve) => setTimeout(resolve, 200));

      // Shuffle while preserving open status
      setItems((prevItems) => {
        // Separate opened and unopened items
        const openedItems = prevItems.filter((item) => item.open);
        const unopenedItems = prevItems.filter((item) => !item.open);

        // Shuffle only the unopened items
        for (let j = unopenedItems.length - 1; j > 0; j--) {
          const k = Math.floor(Math.random() * (j + 1));
          [unopenedItems[j], unopenedItems[k]] = [
            unopenedItems[k],
            unopenedItems[j],
          ];
        }

        // Combine them back (opened items first to maintain their positions)
        return [...openedItems, ...unopenedItems];
      });

      boxes.forEach((box) => (box.style.transform = ""));
      await new Promise((resolve) => setTimeout(resolve, 200));
    }

    setOverlayBg(lightOverlayBg);
    boxes.forEach((box) => box.classList.remove("shuffling"));

    // Assign new indexes based on current order
    setItems((prevItems) => {
      return prevItems.map((item, index) => ({
        ...item,
        id: index + 1, // Assign new sequential IDs
      }));
    });

    setTimeout(() => {
      numberSpans.forEach((span, index) => (span.textContent = index + 1));
    }, 300);

    setIsShuffling(false);
  };

  const randomSpin = async () => {
    resetTimer();
    setRandomSpinActive(true);
    const spinSound = new Audio("/sounds/notification1.mp3");
    const boxes = document.querySelectorAll(".main-two >.list > div");
    boxes.forEach((box) => box.classList.remove("lighting-effect"));

    const unopenedBoxes = items.filter((item) => !item.open);
    if (unopenedBoxes.length === 0) {
      setRandomSpinActive(false);
      return;
    }

    const totalHops = 10 + Math.floor(Math.random() * 11);
    let currentHop = 0;
    let currentIndex = Math.floor(Math.random() * boxes.length);

    // Find first unopened box if initial selection is opened
    while (items[currentIndex]?.open && currentHop < boxes.length) {
      currentIndex = (currentIndex + 1) % boxes.length;
      currentHop++;
    }

    const highlightBox = (index) => {
      boxes.forEach((box) => box.classList.remove("lighting-effect"));
      if (!items[index]?.open) {
        boxes[index].classList.add("lighting-effect");
        spinSound.currentTime = 0;
        spinSound.play();
      }
    };

    highlightBox(currentIndex);

    while (currentHop < totalHops) {
      await new Promise((resolve) =>
        setTimeout(resolve, 100 + currentHop * 10)
      );

      // Only highlight unopened boxes
      let nextIndex;
      do {
        nextIndex = Math.floor(Math.random() * boxes.length);
      } while (
        (nextIndex === currentIndex && boxes.length > 1) ||
        (items[nextIndex] && items[nextIndex].open)
      );

      currentIndex = nextIndex;
      highlightBox(currentIndex);
      currentHop++;
    }

    await new Promise((resolve) => setTimeout(resolve, 500));
    boxes.forEach((box) => box.classList.remove("lighting-effect"));

    const finalBox = boxes[currentIndex];
    const finalItem = items[currentIndex];

    if (!finalItem || finalItem.open) {
      setRandomSpinActive(false);
      return;
    }

    // Start timer for the selected question
    setIsTimerRunning(true);
    setTimeLeft(15);

    const overlay = finalBox.querySelector(".overlay");
    if (overlay) overlay.classList.add("open");

    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === finalItem.id ? { ...item, open: true } : item
      )
    );

    const question = questions.find((q) => q.id === finalItem.id);
    setCurrentQuestion(question);
    setCurrentContestant((prev) => (prev === "B" ? "A" : "B"));
    setDisplayQuestion(true);
    setRandomSpinActive(false);
  };

  const updatedCashPrice = cashPrice.map((level, index) => ({
    ...level,
    active: index === currentLevel,
  }));

  return (
    <div style={{ position: "relative" }}>
      <div className="last-stage">
        <div className="stage-two">
          <div
            className="main-two"
            ref={mainRef}
            style={{ transition: "transform 0.8s ease-out" }}
          >
            <div
              className={`list ${
                items.every((item) => item.open) ? "all-open" : ""
              }`}
            >
              {items.map((item, index) => (
                <ItemTwo
                  fontSize={"20px"}
                  key={item.id}
                  text={item.question}
                  boxBackgroundImage={boxBackgroundsMap[item.id]}
                  overlayBg={overlayBg}
                  index={index}
                  onOpen={(event) => handleOnItemClick(item.id, event)}
                  isShuffling={isShuffling}
                  disabled={
                    isTimerRunning ||
                    isZoomed ||
                    item.open ||
                    isSpinning ||
                    randomSpinActive ||
                    gameEnded
                  }
                />
              ))}
            </div>
          </div>
        </div>
        <div className="progress-ladder">
          <div className="contestants">
            <h3>Contestant Points</h3>
            <table>
              <thead>
                <tr>
                  <th>A</th>
                  <th>B</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{contestants.find((c) => c.name === "A").points}</td>
                  <td>{contestants.find((c) => c.name === "B").points}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="ladder">
            <div></div>
            <div className="list">
              {updatedCashPrice
                .sort((a, b) => b.level - a.level)
                .map((cashItem) => (
                  <div
                    key={cashItem.level}
                    className={`level ${cashItem.active ? "active" : ""}`}
                  >
                    <span className="hex-left"></span>
                    <div className="hex-center">
                      <span className="index">{cashItem.level}</span>
                      <span>₦{cashItem.price.toLocaleString("en-US")}</span>
                    </div>
                    <span className="hex-right"></span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>

      {displayQuestion && currentQuestion && (
        <div>
          <Backdrop />
          <div className="action-container">
            <div className="action-modal">
              <h1>
                QUESTION {currentQuestion.id} (Contestant {currentContestant})
              </h1>
              <div>
                <div className="question">
                  <p>{currentQuestion.question}</p>
                  <svg width="100%" height="100%">
                    <defs>
                      <linearGradient
                        id="gradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#ffb200" />
                        <stop offset="100%" stopColor="#f82f5d" />
                      </linearGradient>
                    </defs>
                    <text
                      x="50%"
                      y="50%"
                      dominantBaseline="middle"
                      textAnchor="middle"
                      stroke="url(#gradient)"
                      strokeWidth="2px"
                      fill="transparent"
                      fontWeight="bold"
                      fontSize="150px"
                    >
                      ?
                    </text>
                  </svg>
                </div>
                <div className="btn-group">
                  <button onClick={() => handleAnswer("wrong")}>Wrong</button>
                  <button onClick={() => handleAnswer("correct")}>
                    Correct
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {displayWinner && (
        <div>
          <Backdrop />
          <div className="action-container">
            <div className="action-modal">
              <h1>The Winner Is</h1>
              <div>
                <div className="question">
                  <p>{winningMessage}</p>
                  <svg width="100%" height="100%">
                    <defs>
                      <linearGradient
                        id="gradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#ffb200" />
                        <stop offset="100%" stopColor="#f82f5d" />
                      </linearGradient>
                    </defs>
                    <text
                      x="50%"
                      y="50%"
                      dominantBaseline="middle"
                      textAnchor="middle"
                      stroke="url(#gradient)"
                      strokeWidth="2px"
                      fill="transparent"
                      fontWeight="bold"
                      fontSize="150px"
                    >
                      💵
                    </text>
                  </svg>
                </div>
                <div className="btn-group">
                  <button onClick={() => setDisplayWinner(false)}>Close</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className={`introduction ${hideIntro ? "hide" : ""}`}>
        <Backdrop />
        <div className="content">
          <div>
            <h4>GAME</h4>
            <h1>Money Ladder</h1>
          </div>
          <img onClick={() => handleHideIntro()} src="/images/play.png" />
          <span>
            Click each box to reveal a question. Contestants alternate answering
            questions. Correct answers move up the cash ladder, wrong answers
            move down.
          </span>
        </div>
      </div>

      <div className="controls">
        {showOptions && <Backdrop />}
        <div className={`${hideIntro === false ? "hide" : ""}`}>
          <MenuOutlinedIcon
            ref={linkRef}
            onClick={() => toggleMoreFunctions()}
          />
          <div
            ref={dropdownRef}
            className={`options ${displayMoreFunctions ? "show" : ""}`}
          >
            <header>Game Options</header>
            <div>
              {!isTimerRunning &&
              !isZoomed &&
              !randomSpinActive &&
              !gameEnded ? (
                <>
                  <span onClick={randomSpin}>Random spinner</span>
                  <span onClick={shuffle}>Shuffle</span>
                </>
              ) : null}
              <span onClick={reloadPage}>Start Again</span>
              <span onClick={toggleMoreFunctions}>Resume</span>
            </div>
          </div>
        </div>
        <div>
          <div>
            {disableSound ? (
              <VolumeOffOutlinedIcon onClick={handleDisableSound} />
            ) : (
              <VolumeUpOutlinedIcon onClick={handleDisableSound} />
            )}
          </div>
          <CloseOutlinedIcon onClick={reloadPage} />
        </div>
      </div>
      <div className="timer">
        <div className="base-timer">
          <svg
            className="base-timer__svg"
            viewBox="0 0 100 100"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g className="base-timer__circle">
              <circle
                className="base-timer__path-elapsed"
                cx="50"
                cy="50"
                r="45"
              ></circle>
              <path
                id="base-timer-path-remaining"
                strokeDasharray="283"
                className={`base-timer__path-remaining ${remainingPathColor}`}
                d="
            M 50, 50
            m -45, 0
            a 45,45 0 1,0 90,0
            a 45,45 0 1,0 -90,0
          "
              ></path>
            </g>
          </svg>
          <span id="base-timer-label" className="base-timer__label">
            {formatTime(timeLeft)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default MoneyLadder;
