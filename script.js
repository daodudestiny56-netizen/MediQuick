document.addEventListener("DOMContentLoaded", () => {
  // --- Data: Emergency SOPs ---
  const defaultSOPs = {
    cpr: {
      title: "CPR (Cardiopulmonary Resuscitation)",
      image: "assets/cpr.png",

      rhythm: true,
      steps: [
        "1. CHECK safety. Ensure the scene is safe for you and the victim.",
        "2. CHECK responsiveness. Tap shoulders and shout 'Are you okay?'.",
        "3. CALL Emergency Services (112) immediately if unresponsive.",
        "4. CHECK breathing. Scan chest for movement for 5-10 seconds.",
        "5. START COMPRESSIONS. Place heel of hand on center of chest.",
        "6. INTERLOCK fingers. Keep elbows straight and push hard and fast.",
        "7. DEPTH: Push down at least 2 inches (5 cm).",
        "8. RATE: Push at 100-120 beats per minute. (Follow the beat below)",
        "9. CONTINUE until help arrives or the person breathes.",
      ],
    },
    choking: {
      title: "Choking (Heimlich Maneuver)",
      image: "assets/choking.png",

      rhythm: false,
      steps: [
        "1. ASK 'Are you choking?'. If they can speak or cough forcefully, encourage coughing.",
        "2. STAND behind the person. Wrap arms around their waist.",
        "3. MAKE A FIST with one hand. Place thumb side above navel, below ribs.",
        "4. GRASP FIST with other hand.",
        "5. THRUST inward and upward forcefully.",
        "6. REPEAT thrusts until object is expelled or person becomes unresponsive.",
      ],
    },
    bleeding: {
      title: "Severe Bleeding Control",
      image: "assets/bleeding.png",

      rhythm: false,
      steps: [
        "1. PROTECT yourself. Wear gloves if possible.",
        "2. EXPOSE the wound. Remove or cut clothing.",
        "3. APPLY PRESSURE. Cover with sterile cloth/gauze and push hard directly on wound.",
        "4. MAINTAIN pressure. Do not stop to check the wound.",
        "5. ADD layers. If blood soaks through, add more cloth on top. Do not remove the first layer.",
        "6. TOURNIQUET: If bleeding is on a limb and unaffected by pressure, apply a tourniquet 2-3 inches above wound.",
        "7. TIGHTEN until bleeding stops completely.",
      ],
    },
    stroke: {
      title: "Stroke (F.A.S.T.)",
      image: "assets/stroke.png",

      rhythm: false,
      steps: [
        "1. F - FACE: Ask the person to smile. Does one side droop?",
        "2. A - ARMS: Ask them to raise both arms. Does one drift downward?",
        "3. S - SPEECH: Ask them to repeat a simple phrase. Is speech slurred of strange?",
        "4. T - TIME: If you observe any of these signs, call Emergency Services immediately.",
        "5. NOTE the time when symptoms first appeared.",
        "6. DO NOT give them anything to eat or drink (including aspirin).",
      ],
    },
    heart_attack: {
      title: "Heart Attack",
      image: "assets/heart_attack.png",

      rhythm: false,
      steps: [
        "1. CALL Emergency Services immediately.",
        "2. HAVE THE PERSON SIT DOWN, rest, and try to keep calm.",
        "3. LOOSEN any tight clothing.",
        "4. ASK if they take chest pain medicine (nitroglycerin) and help them take it.",
        "5. ASPIRIN: If they are not allergic, chew and swallow one adult aspirin (325mg).",
        "6. MONITOR breathing and pulse. Be ready to start CPR if they become unresponsive.",
      ],
    },
    anaphylaxis: {
      title: "Anaphylaxis (Allergic Reaction)",
      image: "assets/anaphylaxis.png",

      rhythm: false,
      steps: [
        "1. CALL Emergency Services immediately.",
        "2. ASK if they have an epinephrine auto-injector (EpiPen).",
        "3. INJECT: Press tip firmly against outer thigh (through clothes if needed) until it clicks.",
        "4. HOLD for 3-10 seconds (check device instructions).",
        "5. MASSAGE the injection site for 10 seconds.",
        "6. LAY the person flat with legs raised. If breathing is difficult, let them sit up.",
        "7. MONITOR: A second dose may be needed if help doesn't arrive in 5-15 minutes.",
      ],
    },
    burns: {
      title: "Severe Burns",
      image: "assets/burns.png",

      rhythm: false,
      steps: [
        "1. STOP the burning process. Remove the person from the source.",
        "2. COOL the burn with cool (not cold) running water for at least 10-20 minutes.",
        "3. REMOVE jewelry or tight items from the burned area before swelling starts.",
        "4. DO NOT break blisters.",
        "5. COVER loosely with sterile gauze or plastic wrap (clean).",
        "6. DO NOT use ice, butter, or ointments on severe burns.",
        "7. TREAT for shock (lay flat, elevate feet) and call Emergency Services.",
      ],
    },
    drowning: {
      title: "Drowning",
      image: "assets/drowning.png",

      rhythm: false,
      steps: [
        "1. GET TO SAFETY. Do not enter water unless trained. Reach or throw an object.",
        "2. CHECK breathing and responsiveness immediately once on land.",
        "3. IF NOT BREATHING, start CPR immediately.",
        "4. GIVE 2 rescue breaths first, then 30 chest compressions.",
        "5. CONTINUE cycles of 30 compressions and 2 breaths.",
        "6. ROLL person onto side if they vomit to clear airway.",
        "7. CALL Emergency Services even if they recover (secondary drowning risk).",
      ],
    },
    poisoning: {
      title: "Poisoning",
      image: "assets/poisoning.png",

      rhythm: false,
      steps: [
        "1. ASSESS safety. Check for dangerous fumes or spills.",
        "2. CHECK signs: Burns around mouth, difficult breathing, vomiting, unusual odors.",
        "3. CALL Poison Control or Emergency Services immediately.",
        "4. IF SWALLOWED: Do not induce vomiting unless told by professionals.",
        "5. IF INHALED: Move person to fresh air immediately.",
        "6. IF ON SKIN/EYES: Rinse continuously with water for 15-20 minutes.",
        "7. GATHER medical history and the poison container/label for responders.",
      ],
    },
    fractures: {
      title: "Fractures & Spinal Injuries",
      image: "assets/fractures.png",

      rhythm: false,
      steps: [
        "1. STOP bleeding if present. Apply pressure cleanly.",
        "2. IMMOBILIZE the injured area. Do not try to realign the bone.",
        "3. APPLY splints or padding above and below the fracture.",
        "4. SPINAL INJURY: If head/neck injury suspected, DO NOT MOVE the person.",
        "5. HOLD head still with both hands to prevent movement.",
        "6. APPLY ice packs wrapped in cloth to reduce swelling.",
        "7. TREAT for shock and wait for Emergency Services.",
      ],
    },
    fainting: {
      title: "Fainting (Syncope)",
      image: "assets/fainting.png",

      rhythm: false,
      steps: [
        "1. LAY the person flat on their back immediately.",
        "2. ELEVATE legs about 12 inches (30 cm) to restore blood flow to the brain.",
        "3. LOOSEN tight clothing (collars, belts, ties).",
        "4. CHECK breathing. If not breathing, start CPR.",
        "5. ROLL onto side if they vomit or bleed from mouth.",
        "6. KEEP them lying down for at least 10-15 minutes after they wake up.",
        "7. CALL Emergency Services if they do not wake up within 1 minute or were injured falling.",
      ],
    },
  };

  // --- Core Logic ---
  const STORAGE_KEY = 'mediquick_sops_v7';
  let sopsData = {};

  // DOM Elements
  const emergencyBtn = document.getElementById('emergency-toggle');
  const homeView = document.getElementById('home-view');
  const guideView = document.getElementById('guide-view');
  const guideContainer = document.getElementById('guide-container');
  const backBtn = document.getElementById('back-btn');
  const voiceBtn = document.getElementById('voice-btn');

  const sopCards = document.querySelectorAll('.sop-card');
  const statusEl = document.getElementById('storage-status');

  // Triage DOM
  const triageBtn = document.getElementById('triage-btn');
  const triageModal = document.getElementById('triage-modal');
  const closeTriageBtn = document.getElementById('close-triage');
  const questionEl = document.getElementById('triage-question');
  const yesBtn = document.querySelector('.yes-btn');
  const noBtn = document.querySelector('.no-btn');

  // Speech Sys
  let synthesis = window.speechSynthesis;
  let speaking = false;

  // 1. Offline-First: Load Data
  function loadData() {
    const cached = localStorage.getItem(STORAGE_KEY);
    if (cached) {
      sopsData = JSON.parse(cached);
      statusEl.textContent = "Loaded from Device";
    } else {
      sopsData = defaultSOPs;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultSOPs));
      statusEl.textContent = "Data Cached";
    }
  }

  // 2. Emergency Mode Toggle
  emergencyBtn.addEventListener('click', () => {
    document.body.classList.toggle('emergency-mode');
    const isActive = document.body.classList.contains('emergency-mode');
    emergencyBtn.innerHTML = isActive ? "🛑 Exit Emergency Mode" : "⚠️ Emergency Mode";
  });

  // --- Search Functionality ---
  const searchBar = document.getElementById('search-bar');
  
  searchBar.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    sopCards.forEach(card => {
        const title = card.querySelector('h2').textContent.toLowerCase();
        const subtitle = card.querySelector('p').textContent.toLowerCase();
        // Check keywords in data-sop if needed, but text content is usually enough
        if (title.includes(query) || subtitle.includes(query)) {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.3s ease';
        } else {
            card.style.display = 'none';
        }
    });
  });

  // --- Location Logic ---
  const locateBtn = document.getElementById('locate-btn');
  const locationPanel = document.getElementById('location-panel');
  const locCoords = document.getElementById('loc-coords');
  const locAddress = document.getElementById('loc-address');
  const refreshLocBtn = document.getElementById('refresh-loc');
  const mapsLink = document.getElementById('maps-link');

  function getLocation() {
    locationPanel.classList.remove('hidden-panel');
    locCoords.textContent = "Triangulating... (Please Allow Access)";
    locAddress.textContent = "Fetching address...";
    
    if (!navigator.geolocation) {
        locCoords.textContent = "Geolocation is not supported by this browser.";
        return;
    }

    navigator.geolocation.getCurrentPosition(success, error, {
        enableHighAccuracy: true,
        timeout: 15000, // Increased timeout
        maximumAge: 0
    });
  }

  async function success(position) {
    const lat = position.coords.latitude.toFixed(5);
    const lng = position.coords.longitude.toFixed(5);
    const accuracy = position.coords.accuracy;
    
    locCoords.innerHTML = `${lat}, ${lng} <br><small>(Accuracy: ±${Math.round(accuracy)}m)</small>`;
    mapsLink.href = `https://www.google.com/maps?q=${lat},${lng}`;

    // Improve Address Finding (Reverse Geocoding)
    if (navigator.onLine) {
        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
            const data = await response.json();
            locAddress.textContent = data.display_name || "Address not found";
        } catch (e) {
            locAddress.textContent = "Offline - Address unavailable";
        }
    } else {
        locAddress.textContent = "Offline - Address unavailable";
    }
  }

  function error(err) {
    locCoords.textContent = "Unable to retrieve location.";
    console.warn(`ERROR(${err.code}): ${err.message}`);
  }

  locateBtn.addEventListener('click', () => {
      // Toggle panel
      if (locationPanel.classList.contains('hidden-panel')) {
          getLocation();
      } else {
          locationPanel.classList.add('hidden-panel');
      }
  });

  refreshLocBtn.addEventListener('click', getLocation);


  // --- Haptic/Vibration Logic ---
  let vibrationInterval;

  function startVibration() {
      if (!navigator.vibrate) return;
      // 100 pushes per minute = 1 push every 600ms
      // Vibrate for 100ms
      vibrationInterval = setInterval(() => {
          navigator.vibrate(100);
      }, 600);
  }

  function stopVibration() {
      if (vibrationInterval) {
          clearInterval(vibrationInterval);
          vibrationInterval = null;
      }
      navigator.vibrate(0); // Stop any ongoing vibration
  }

  function showGuide(sopKey) {
    const sop = sopsData[sopKey];
    if (!sop) return;

    // Hide Home, Show Guide
    homeView.classList.add('hidden-view');
    homeView.classList.remove('active-view');
    guideView.classList.remove('hidden-view');
    guideView.classList.add('active-view');

    // Reset Voice & Vibration
    stopSpeaking();
    stopVibration();

    // Start Vibration if CPR
    if (sop.rhythm) {
        startVibration();
    }

    // Render Content
    renderSOP(sop);
  }

  function showHome() {
    stopSpeaking();
    stopVibration(); // Ensure vibration stops when going home
    guideView.classList.add('hidden-view');
    guideView.classList.remove('active-view');
    homeView.classList.remove('hidden-view');
    homeView.classList.add('active-view');

    // Cleanup
    guideContainer.innerHTML = '';
  }

  backBtn.addEventListener('click', showHome);

  sopCards.forEach(card => {
    card.addEventListener('click', () => {
      const key = card.getAttribute('data-sop');
      showGuide(key);
    });
  });

  // 4. Rendering & Typewriter
  function renderSOP(sop) {
    guideContainer.innerHTML = '';

    // Store text for reading
    guideContainer.setAttribute('data-read-text', `${sop.title}. ${sop.steps.join('. ')}`);

    // Title Wrapper
    const headerDiv = document.createElement('div');
    headerDiv.className = 'sop-header glass-panel';
    headerDiv.style.padding = '20px';

    const titleEl = document.createElement('h1');
    titleEl.className = 'typewriter-text';
    titleEl.textContent = "";
    headerDiv.appendChild(titleEl);

    // Image if exists
    if (sop.image) {
      const img = document.createElement('img');
      img.src = sop.image;
      img.alt = `${sop.title} illustration`;
      img.className = "instruction-img";
      headerDiv.appendChild(img);
    }

    // Metronome if needed
    if (sop.rhythm) {
      const metronome = document.createElement('div');
      metronome.className = 'cpr-metronome';
      metronome.innerHTML = "PUSH";
      headerDiv.appendChild(metronome);
    }

    guideContainer.appendChild(headerDiv);

    // Typewriter Effect
    typeWriter(titleEl, sop.title, 50);

    // Steps
    sop.steps.forEach((stepText, index) => {
      const stepEl = document.createElement('div');
      stepEl.className = 'step-container glass-panel';
      stepEl.innerHTML = `
                <div class="step-number">Step ${index + 1}</div>
                <div class="step-content">${stepText}</div>
            `;
      guideContainer.appendChild(stepEl);

      // Observe for animation
      observer.observe(stepEl);
    });
  }

  function typeWriter(element, text, speed) {
    let i = 0;
    element.textContent = "";
    function type() {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      } else {
        element.style.borderRight = "none";
      }
    }
    type();
  }

  // 5. Intersection Observer
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  // --- Voice Assistant Feature ---
  function speakText() {
    if (!synthesis) return;

    const textToRead = guideContainer.getAttribute('data-read-text');
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.rate = 0.85; // Slower speed for clarity
    utterance.pitch = 1.0;

    utterance.onend = () => {
      speaking = false;
      updateVoiceBtn();
    };

    synthesis.speak(utterance);
    speaking = true;
    updateVoiceBtn();
  }

  function stopSpeaking() {
    if (!synthesis) return;
    synthesis.cancel();
    speaking = false;
    updateVoiceBtn();
  }

  function updateVoiceBtn() {
    if (speaking) {
      voiceBtn.classList.add('speaking');
      voiceBtn.innerHTML = "⬛ Stop Audio";
    } else {
      voiceBtn.classList.remove('speaking');
      voiceBtn.innerHTML = "🔊 Read Aloud";
    }
  }

  voiceBtn.addEventListener('click', () => {
    if (speaking) {
      stopSpeaking();
    } else {
      speakText();
    }
  });


  // --- Triage Logic ---
  let triageStep = 0;

  // Simple decision tree
  // Q1: Conscious? No -> CPR. Yes -> Q2
  // Q2: Bleeding? Yes -> Bleeding. No -> Q3
  // Q3: Speaking? No -> Stroke. Yes -> General

  function resetTriage() {
    triageStep = 0;
    questionEl.textContent = "Is the person conscious?";
    triageModal.classList.remove('hidden-modal');
  }

  function closeTriage() {
    triageModal.classList.add('hidden-modal');
  }

  function handleTriage(answer) {
    // Step 0: Conscious?
    if (triageStep === 0) {
      if (answer === 'no') {
        closeTriage();
        showGuide('cpr');
        return;
      } else {
        triageStep = 1;
        questionEl.textContent = "Are they bleeding heavily?";
      }
    }
    // Step 1: Bleeding?
    else if (triageStep === 1) {
      if (answer === 'yes') {
        closeTriage();
        showGuide('bleeding');
        return;
      } else {
        triageStep = 2;
        questionEl.textContent = "Can they speak clearly?";
      }
    }
    // Step 2: Speaking?
    else if (triageStep === 2) {
      if (answer === 'no') {
        closeTriage();
        showGuide('stroke');
        return;
      } else {
        closeTriage();
        // Default fallback
        alert("Please check specific symptoms for Heart Attack, Poisoning, or others from the main menu.");
      }
    }
  }

  triageBtn.addEventListener('click', resetTriage);
  closeTriageBtn.addEventListener('click', closeTriage);

  yesBtn.addEventListener('click', () => handleTriage('yes'));
  noBtn.addEventListener('click', () => handleTriage('no'));

  // Initialize
  loadData();
  window.addEventListener('online', () => document.getElementById('connection-status').textContent = "🟢 Online");
  window.addEventListener('offline', () => document.getElementById('connection-status').textContent = "🔴 Offline");
  // Service Worker Registration
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js')
      .then(reg => {
          console.log('Service Worker Registered');
          
          // Check for updates
          reg.onupdatefound = () => {
              const installingWorker = reg.installing;
              installingWorker.onstatechange = () => {
                  if (installingWorker.state === 'installed') {
                      if (navigator.serviceWorker.controller) {
                          // Update available
                          console.log('New content available; refreshing...');
                          window.location.reload();
                      }
                  }
              };
          };
      })
      .catch(err => console.log('Service Worker Registration Failed', err));
      
    // Reload if the controller changes (e.g. skipWaiting called)
    navigator.serviceWorker.addEventListener('controllerchange', () => {
        window.location.reload();
    });
  }
});
