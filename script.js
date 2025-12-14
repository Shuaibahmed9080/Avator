let mouthInterval;

  function talk() {
    const text = document.getElementById("textInput").value;
    if (!text) return;

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.onstart = () => {
      mouthInterval = setInterval(() => {
        document.getElementById("mouth").style.height =
          Math.random() * 40 + "px";
      }, 100);
    };

    utterance.onend = () => {
      clearInterval(mouthInterval);
      document.getElementById("mouth").style.height = "20px";
    };

    speechSynthesis.speak(utterance);
  }