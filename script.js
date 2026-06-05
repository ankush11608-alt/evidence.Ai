/**
 * EVIDENCE.AI — Premium Cyberpunk Intelligence Dashboard Script
 * Pure Vanilla JavaScript Workspace Implementation
 */

document.addEventListener("DOMContentLoaded", function () {
  // ================= STATE MANAGEMENT & INITIALIZATIONS =================
  const STORAGE_KEY_CASES = "EAI_CASES_MEM";
  const STORAGE_KEY_USER = "EAI_ACTIVE_USER";
  const STORAGE_KEY_NOTIF = "EAI_NOTIFS";

  // Preset Default Cases Data Seed
  const defaultCases = [
    {
      id: "EAI-2026-001",
      title: "Operation Midnight Cipher",
      priority: "CRITICAL",
      status: "Open",
      description: "Coordinated cyberattack targeting financial infrastructure across major institutions. Multi-vectored infiltration detected.",
      lead: "Sarah Chen",
      createdDate: "May 21, 2026",
      evidenceCount: 8,
      suspectsCount: 2,
      timelineEvents: 4,
      reportsCount: 3,
      rating: 87,
      category: "Cyber Intrusion"
    },
    {
      id: "EAI-2026-002",
      title: "Project Ghostwire",
      priority: "HIGH",
      status: "Open",
      description: "Sophisticated industrial espionage network leak tracked down to a hostile corporate conglomerate.",
      lead: "Marcus Reyes",
      createdDate: "May 23, 2026",
      evidenceCount: 3,
      suspectsCount: 1,
      timelineEvents: 2,
      reportsCount: 1,
      rating: 64,
      category: "Espionage"
    },
    {
      id: "EAI-2026-003",
      title: "Case Phantom Signal",
      priority: "MEDIUM",
      status: "Pending",
      description: "Unidentified satellite communication bursts traced back to anomalous ground terminal locations.",
      lead: "Lin Zhao",
      createdDate: "May 24, 2026",
      evidenceCount: 5,
      suspectsCount: 3,
      timelineEvents: 5,
      reportsCount: 2,
      rating: 52,
      category: "Telecom"
    },
    {
      id: "EAI-2026-004",
      title: "Operation Red Ledger",
      priority: "MEDIUM",
      status: "Open",
      description: "Financial fraud investigation involving shell companies, illicit blockchain mixers, and currency laundering.",
      lead: "James Bond",
      createdDate: "May 26, 2026",
      evidenceCount: 2,
      suspectsCount: 1,
      timelineEvents: 3,
      reportsCount: 1,
      rating: 59,
      category: "Financial Scan"
    },
    {
      id: "EAI-2026-005",
      title: "Case Silhouette",
      priority: "MEDIUM",
      status: "Closed",
      description: "Identity theft ring operating across 5 states. Estimated 200+ victims identified so far.",
      lead: "Sarah Chen",
      createdDate: "May 28, 2026",
      evidenceCount: 4,
      suspectsCount: 2,
      timelineEvents: 4,
      reportsCount: 1,
      rating: 45,
      category: "Surveillance"
    },
    {
      id: "EAI-2026-006",
      title: "property crime",
      priority: "LOW",
      status: "Open",
      description: "General unauthorized physical access and minor digital vandalism of public industrial assets.",
      lead: "Agent Zero",
      createdDate: "May 29, 2026",
      evidenceCount: 1,
      suspectsCount: 0,
      timelineEvents: 1,
      reportsCount: 0,
      rating: 18,
      category: "Physical Security"
    }
  ];

  // Load from Storage or Initialize Default Cases
  let casesData = JSON.parse(localStorage.getItem(STORAGE_KEY_CASES));
  if (!casesData || casesData.length === 0) {
    casesData = defaultCases;
    localStorage.setItem(STORAGE_KEY_CASES, JSON.stringify(casesData));
  }

  // Active Navigation Target Page Memory
  let currentActivePageId = "page-dashboard";
  let currentSelectedCaseId = null;
  let activeFilterStatus = "ALL";

  // System Notification Queue
  let notifications = [
    { text: "System security protocols active.", time: "Just now", read: false },
    { text: "Dynamic diagnostic link established.", time: "1 min ago", read: false },
    { text: "Authorized clearance active: LEVEL 4.", time: "10 mins ago", read: true }
  ];

  // ================= DYNAMIC CLOCK & TIMERS =================
  function updateSystemClock() {
    const clockEl = document.getElementById("realtime-clock");
    const dateEl = document.getElementById("realtime-date");
    const subtitleEl = document.getElementById("dashboard-subtitle");

    if (!clockEl || !dateEl) return;

    const now = new Date();
    
    // Format Time: HH:MM:SS
    const hrs = String(now.getUTCHours()).padStart(2, "0");
    const mins = String(now.getUTCMinutes()).padStart(2, "0");
    const secs = String(now.getUTCSeconds()).padStart(2, "0");
    clockEl.textContent = `${hrs}:${mins}:${secs}`;

    // Format Date: Month Day, Year UTC
    const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    const month = months[now.getUTCMonth()];
    const date = now.getUTCDate();
    const year = now.getUTCFullYear();
    dateEl.textContent = `${month} ${date}, ${year} UTC`;

    // Sync subtitle banner clock
    if (subtitleEl) {
      const days = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];
      const dayName = days[now.getUTCDay()];
      subtitleEl.textContent = `${dayName}, ${month} ${date}, ${year} — CLEARANCE: TOP SECRET`;
    }
  }
  setInterval(updateSystemClock, 1000);
  updateSystemClock();

  // Network Simulation (Visual latency fluctuate)
  setInterval(() => {
    const latencyEl = document.getElementById("latency-val");
    if (latencyEl) {
      const currentLat = Math.floor(Math.random() * 15) + 10;
      latencyEl.textContent = `${currentLat}ms`;
    }
  }, 4000);


  // ================= AUTHENTICATION SHIELD SYSTEM =================
  const authForm = document.getElementById("auth-form");
  const authScreen = document.getElementById("auth-screen");
  const mainWorkspace = document.getElementById("main-workspace");

  // Load Saved User Settings Profile if available
  const savedUser = JSON.parse(localStorage.getItem(STORAGE_KEY_USER));
  if (savedUser) {
    document.getElementById("auth-id").value = savedUser.email;
    document.getElementById("sidebar-user-name").textContent = savedUser.username || "Agent EAI-7734";
    document.getElementById("sidebar-user-clearance").textContent = savedUser.clearance || "Top Secret";
    document.getElementById("settings-username").value = savedUser.username || "Agent EAI-7734";
    document.getElementById("settings-email").value = savedUser.email;
  }

  // Handle Authentication submit
  if (authForm) {
    authForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const emailVal = document.getElementById("auth-id").value;
      const rememberChecked = document.getElementById("auth-remember").checked;

      const userProfile = {
        email: emailVal,
        username: emailVal.split("@")[0].toUpperCase(),
        clearance: "Top Secret"
      };

      if (rememberChecked) {
        localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(userProfile));
      }

      // Sync active user credentials
      document.getElementById("sidebar-user-name").textContent = userProfile.username;
      document.getElementById("settings-username").value = userProfile.username;
      document.getElementById("settings-email").value = userProfile.email;

      // Premium Holographic Decryptor Boot & Sync Sequence simulation
      const loginBtn = document.getElementById("auth-btn-submit");
      loginBtn.innerHTML = `<span>Connecting Decrypter...</span> <div class="w-4.5 h-4.5 rounded-full border-2 border-white/20 border-t-cyan-400 animate-spin"></div>`;
      
      setTimeout(() => {
        authScreen.classList.add("hidden");
        const loaderOverlay = document.getElementById("cyber-loader-overlay");
        if (loaderOverlay) {
          loaderOverlay.classList.remove("hidden");
          
          let progress = 0;
          const percentEl = document.getElementById("loader-percent");
          const progressBar = document.getElementById("loader-progress-bar");
          const logsContainer = document.getElementById("loader-terminal-logs");
          
          const diagLogs = [
            { t: 100, text: "> ANALYZING LOCAL OPERATIVE INSTANCE CONFIG..." },
            { t: 300, text: "> DECODING SECURITY CERTIFICATE HASH SEC_LEVEL_4..." },
            { t: 550, text: "> ESTABLISHING ENCRYPTED P2P TUNNEL TO MAIN DATABASE..." },
            { t: 850, text: "> EXTRACTING SECURE AUDIT LOG FILES..." },
            { t: 1100, text: "> SEEDING COGNITIVE NEURAL FORENSIC ENGINE..." },
            { t: 1400, text: "> SYNCING ACTIVE CASES DOSSIERS AND GRAPHS..." },
            { t: 1700, text: "> DECRYPTION IN PROGRESS: ACCESS PROTOCOLS VALIDATED." },
            { t: 2000, text: "> TERMINAL DISPATCH OK. WELCOME TO EVIDENCE.AI." }
          ];
          
          diagLogs.forEach((item) => {
            setTimeout(() => {
              if (logsContainer) {
                const log = document.createElement("p");
                log.className = "text-xs space-x-1 hover-item-slide";
                log.innerHTML = `<span class="text-slate-600">[${new Date().toLocaleTimeString()}]</span> <span class="text-cyan-400 font-bold">${item.text}</span>`;
                logsContainer.appendChild(log);
                logsContainer.scrollTop = logsContainer.scrollHeight;
              }
            }, item.t);
          });
          
          const barInterval = setInterval(() => {
            progress += Math.floor(Math.random() * 10) + 4;
            if (progress >= 100) {
              progress = 100;
              clearInterval(barInterval);
              
              setTimeout(() => {
                loaderOverlay.classList.add("opacity-0");
                setTimeout(() => {
                  loaderOverlay.classList.add("hidden");
                  loaderOverlay.classList.remove("opacity-0");
                  
                  mainWorkspace.classList.remove("hidden");
                  const currentActivePanel = document.getElementById(currentActivePageId);
                  if (currentActivePanel) {
                    currentActivePanel.classList.add("page-fade-in");
                  }
                  
                  showToast("Access Granted. Security clearances approved.", "emerald");
                  
                  // Re-align and trigger visual initializations
                  initializeDashboardStats();
                  renderCasesRegistry();
                  populateReportSelector();
                  triggerIconBoot();
                }, 400);
              }, 300);
            }
            if (percentEl) percentEl.textContent = `DECRYPTION PROGRESS: ${progress}%`;
            if (progressBar) progressBar.style.width = `${progress}%`;
          }, 95);
        } else {
          mainWorkspace.classList.remove("hidden");
          showToast("Access Granted. Security clearances approved.", "emerald");
          initializeDashboardStats();
          renderCasesRegistry();
          populateReportSelector();
          triggerIconBoot();
        }
      }, 700);
    });
  }

  // Sign out disconnect trigger
  const logoutBtn = document.getElementById("btn-logout");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      mainWorkspace.classList.add("hidden");
      authScreen.classList.remove("hidden");
      const loginBtn = document.getElementById("auth-btn-submit");
      loginBtn.innerHTML = `<span>Authenticate</span> <i data-lucide="shield-check" class="w-4.5 h-4.5"></i>`;
      triggerIconBoot();
      showToast("Operative disconnected from neural network.", "pink");
    });
  }


  // ================= GENERAL ROUTING NAVIGATION SWITCHER =================
  const navButtons = {
    "nav-dashboard": "page-dashboard",
    "nav-cases": "page-cases",
    "nav-investigation": "page-investigation",
    "nav-reports": "page-reports",
    "nav-settings": "page-settings"
  };

  const currentViewTitleEl = document.getElementById("topbar-current-view");

  Object.keys(navButtons).forEach((btnId) => {
    const btn = document.getElementById(btnId);
    if (btn) {
      btn.addEventListener("click", () => {
        // Clear all button active styling states
        Object.keys(navButtons).forEach((otherBtnId) => {
          const otherBtn = document.getElementById(otherBtnId);
          if (otherBtn) {
            otherBtn.className = "w-full flex items-center space-x-3.5 px-4 py-3 rounded-xl text-sm font-cyber font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-900/30 transition-colors nav-item-hover";
          }
        });

        // Set active styling on target button
        btn.className = "w-full flex items-center space-x-3.5 px-4 py-3 rounded-xl text-sm font-cyber font-medium text-cyan-400 bg-cyan-950/20 border border-cyan-500/10 transition-colors nav-item-active";

        // Toggle active panels viewport
        const pages = Object.values(navButtons);
        pages.forEach((pageId) => {
          const pageEl = document.getElementById(pageId);
          if (pageEl) {
            pageEl.classList.add("hidden");
          }
        });

        const targetPageId = navButtons[btnId];
        const targetPageEl = document.getElementById(targetPageId);
        if (targetPageEl) {
          targetPageEl.classList.remove("hidden", "page-fade-in");
          // Trigger browser layout flow to restart animation
          void targetPageEl.offsetWidth;
          targetPageEl.classList.add("page-fade-in");
          currentActivePageId = targetPageId;
        }

        // Close drilldown if transitioning away
        if (targetPageId !== "page-cases") {
          closeCaseDetails();
        }

        // Title sync
        const pageNames = {
          "page-dashboard": "Command Center",
          "page-cases": "Case Registry",
          "page-investigation": "Investigation Workspace",
          "page-reports": "Intelligence Dossier Center",
          "page-settings": "System Settings"
        };
        if (currentViewTitleEl) {
          currentViewTitleEl.innerHTML = `<i data-lucide="shield" class="w-5 h-5 text-cyan-400 mr-2"></i> <span>${pageNames[targetPageId]}</span>`;
        }

        triggerIconBoot();
      });
    }
  });


  // ================= MOBILE RESPONSIVE SIDEBAR SLIDER =================
  const mobileToggleBtn = document.getElementById("btn-mobile-sidebar-toggle");
  const sidebarEl = document.getElementById("sidebar");
  if (mobileToggleBtn && sidebarEl) {
    mobileToggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      sidebarEl.classList.toggle("-translate-x-full");
    });
    // Outer clicks on document auto closes responsive menu view
    document.addEventListener("click", (e) => {
      if (window.innerWidth < 768 && !sidebarEl.contains(e.target) && e.target !== mobileToggleBtn) {
        sidebarEl.classList.add("-translate-x-full");
      }
    });
  }

  // Always collapse sidebar-slide when selecting menu items on mobile
  const sidebarButtons = document.querySelectorAll("#sidebar nav button, #btn-logout");
  sidebarButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (window.innerWidth < 768 && sidebarEl) {
        sidebarEl.classList.add("-translate-x-full");
      }
    });
  });

  // ================= NOTIFICATION CENTER DROPDOWN POPULARITY MODULE =================
  const notifBtn = document.getElementById("btn-notifications");
  const notifDropdown = document.getElementById("notif-dropdown");
  const notifClearBtn = document.getElementById("notif-btn-clear");
  const notifBadge = document.getElementById("notif-badge");
  const notifListContainer = document.getElementById("notif-items-list");

  // Local storage persistence for custom alerts list
  let activeNotifications = JSON.parse(localStorage.getItem(STORAGE_KEY_NOTIF)) || notifications;

  function renderNotificationsFeed() {
    if (!notifListContainer) return;
    notifListContainer.innerHTML = "";

    const unreadCount = activeNotifications.filter(n => !n.read).length;
    if (notifBadge) {
      if (unreadCount === 0) {
        notifBadge.classList.add("hidden");
      } else {
        notifBadge.classList.remove("hidden");
      }
    }

    if (activeNotifications.length === 0) {
      notifListContainer.innerHTML = `
        <div class="py-6 text-center text-slate-500 text-xs">
          <p>No new system threats matched.</p>
        </div>
      `;
      return;
    }

    activeNotifications.forEach((notif, idx) => {
      const item = document.createElement("div");
      item.className = `p-2.5 rounded-lg border text-xs flex flex-col space-y-1 transition-all ${
        notif.read 
          ? "bg-slate-950/20 border-slate-900/60 opacity-60" 
          : "bg-cyan-950/20 border-cyan-500/20 shadow-[0_0_8px_rgba(6,182,212,0.05)]"
      }`;
      item.innerHTML = `
        <div class="flex items-center justify-between">
          <span class="font-cyber font-semibold ${notif.read ? 'text-slate-400' : 'text-slate-200'}">${notif.text}</span>
          <span class="text-[9px] font-mono text-slate-500">${notif.time}</span>
        </div>
        <div class="flex items-center justify-end">
          ${!notif.read ? `<button class="text-[9px] font-mono text-cyan-400 hover:text-cyan-300 uppercase tracking-widest cursor-pointer" onclick="markNotificationRead(${idx})">Mark Read</button>` : ''}
        </div>
      `;
      notifListContainer.appendChild(item);
    });
    triggerIconBoot();
  }

  window.markNotificationRead = function (index) {
    if (activeNotifications[index]) {
      activeNotifications[index].read = true;
      localStorage.setItem(STORAGE_KEY_NOTIF, JSON.stringify(activeNotifications));
      renderNotificationsFeed();
      showToast("Diagnostic alert verified.", "cyan");
    }
  };

  if (notifBtn && notifDropdown) {
    notifBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      notifDropdown.classList.toggle("hidden");
    });
    // Outer page click dismisses popover dropdown
    document.addEventListener("click", (e) => {
      if (notifDropdown && !notifDropdown.contains(e.target) && e.target !== notifBtn) {
        notifDropdown.classList.add("hidden");
      }
    });
  }

  if (notifClearBtn) {
    notifClearBtn.addEventListener("click", () => {
      activeNotifications.forEach(n => n.read = true);
      localStorage.setItem(STORAGE_KEY_NOTIF, JSON.stringify(activeNotifications));
      renderNotificationsFeed();
      showToast("All neural indicators marked read.", "emerald");
    });
  }

  // Pre-trigger notifications
  renderNotificationsFeed();

  // ================= REDIRECT PROFILE BUTTON CLICK TO SETTINGS =================
  const btnUserAvatar = document.getElementById("btn-user-avatar");
  if (btnUserAvatar) {
    btnUserAvatar.addEventListener("click", () => {
      const settingsBtn = document.getElementById("nav-settings");
      if (settingsBtn) {
        settingsBtn.click();
      }
    });
  }

  // ================= CASE DRILLDOWN INTERACTIVE SUB-TABS MODULE =================
  const caseTabBtns = {
    "overview": document.getElementById("case-tab-btn-overview"),
    "evidence": document.getElementById("case-tab-btn-evidence"),
    "timeline": document.getElementById("case-tab-btn-timeline")
  };

  const caseTabPanels = {
    "overview": document.getElementById("case-tab-panel-overview"),
    "evidence": document.getElementById("case-tab-panel-evidence"),
    "timeline": document.getElementById("case-tab-panel-timeline")
  };

  Object.keys(caseTabBtns).forEach((tabId) => {
    const btn = caseTabBtns[tabId];
    if (btn) {
      btn.addEventListener("click", () => {
        // Clear all button active classes
        Object.keys(caseTabBtns).forEach((key) => {
          const otherBtn = caseTabBtns[key];
          if (otherBtn) {
            otherBtn.className = "px-4 py-2.5 text-xs font-cyber font-semibold text-slate-400 hover:text-slate-200 border-b-2 border-transparent uppercase tracking-widest transition-all cursor-pointer";
          }
        });

        // Set active tab button design classes
        btn.className = "px-4 py-2.5 text-xs font-cyber font-semibold text-cyan-400 border-b-2 border-cyan-400 uppercase tracking-widest transition-all cursor-pointer";

        // Toggle visibility and hide other panels
        Object.keys(caseTabPanels).forEach((key) => {
          const panel = caseTabPanels[key];
          if (panel) {
            panel.classList.add("hidden");
          }
        });

        const targetPanel = caseTabPanels[tabId];
        if (targetPanel) {
          targetPanel.classList.remove("hidden");
        }
        triggerIconBoot();
      });
    }
  });


  // ================= TOAST NOTIFICATION MODULE =================
  function showToast(message, colorClass = "cyan") {
    window.showToast = showToast;
    const existingContainer = document.getElementById("toast-container");
    if (existingContainer) {
      existingContainer.remove();
    }

    const toastBox = document.createElement("div");
    toastBox.id = "toast-container";
    toastBox.className = "fixed bottom-5 right-5 z-50 max-w-sm w-full bg-slate-950/95 border rounded-2xl p-4 shadow-[0_0_30px_rgba(0,0,0,0.8)] backdrop-blur-md flex items-start space-x-3 transition-all duration-300 transform translate-y-10 opacity-0";
    
    let borderCol = "border-cyan-500/30";
    let textCol = "text-cyan-400";
    let iconName = "cpu";

    if (colorClass === "emerald") {
      borderCol = "border-emerald-500/30";
      textCol = "text-emerald-400";
      iconName = "shield-check";
    } else if (colorClass === "pink" || colorClass === "red") {
      borderCol = "border-red-500/30";
      textCol = "text-red-400";
      iconName = "alert-octagon";
    }

    toastBox.classList.add(borderCol);

    toastBox.innerHTML = `
      <div class="p-1.5 bg-slate-900 rounded-lg min-w-8 flex items-center justify-center text-slate-400">
        <i data-lucide="${iconName}" class="w-4 h-4 ${textCol}"></i>
      </div>
      <div class="flex-1">
        <span class="text-[10px] font-mono tracking-widest uppercase text-slate-500">Neural Feed Log</span>
        <p class="text-xs text-slate-200 mt-1 leading-relaxed">${message}</p>
      </div>
      <button class="text-slate-500 hover:text-slate-200" onclick="this.closest('#toast-container').remove()">
        <i data-lucide="x" class="w-3.5 h-3.5"></i>
      </button>
    `;

    document.body.appendChild(toastBox);

    // Trigger transition Reflow
    setTimeout(() => {
      toastBox.classList.remove("translate-y-10", "opacity-0");
    }, 50);

    // Clear after 4 seconds
    setTimeout(() => {
      toastBox.classList.add("translate-y-10", "opacity-0");
      setTimeout(() => {
        toastBox.remove();
      }, 300);
    }, 4500);

    triggerIconBoot();
  }


  // ================= STATISTICS COMPILER MODULE =================
  function initializeDashboardStats() {
    const statActive = document.getElementById("stat-active-cases");
    const statEvidence = document.getElementById("stat-evidence");
    const statSuspects = document.getElementById("stat-suspects");

    if (!statActive || !statEvidence || !statSuspects) return;

    // Compile values based on local repository storage
    const activeCount = casesData.filter(c => c.status !== "Closed").length;
    const totalEvidence = casesData.reduce((acc, curr) => acc + (curr.evidenceCount || 0), 0);
    const totalSuspects = casesData.reduce((acc, curr) => acc + (curr.suspectsCount || 0), 0);

    statActive.textContent = activeCount;
    statEvidence.textContent = totalEvidence;
    statSuspects.textContent = totalSuspects;
  }


  // ================= CASES WORKSPACE MODULE =================
  const container = document.getElementById("cases-cards-container");
  const searchInput = document.getElementById("cases-filter-input");
  const globalSearchInput = document.getElementById("global-search-input");

  // Category Filtering triggers
  const filterBtns = {
    "filter-case-all": "ALL",
    "filter-case-open": "Open",
    "filter-case-pending": "Pending",
    "filter-case-closed": "Closed"
  };

  Object.keys(filterBtns).forEach((btnId) => {
    const btn = document.getElementById(btnId);
    if (btn) {
      btn.addEventListener("click", () => {
        // Toggle Styles classes
        Object.keys(filterBtns).forEach((otherBtnId) => {
          const otherBtn = document.getElementById(otherBtnId);
          if (otherBtn) {
            otherBtn.className = "px-3.5 py-1.5 text-xs font-cyber font-semibold rounded-lg text-slate-400 hover:text-slate-200 cursor-pointer";
          }
        });
        btn.className = "px-3.5 py-1.5 text-xs font-cyber font-semibold rounded-lg bg-cyan-950/40 border border-cyan-500/15 text-cyan-400 cursor-pointer";
        activeFilterStatus = filterBtns[btnId];
        renderCasesRegistry();
      });
    }
  });

  // Render Case cards loop
  function renderCasesRegistry(filterTerm = "") {
    if (!container) return;
    container.innerHTML = "";

    const activeCases = casesData.filter((item) => {
      // Filter status matches
      const matchesStatus = activeFilterStatus === "ALL" || item.status === activeFilterStatus;
      
      // Filter search strings matches
      const matchSearch = item.title.toLowerCase().includes(filterTerm.toLowerCase()) || 
                          item.id.toLowerCase().includes(filterTerm.toLowerCase()) ||
                          item.lead.toLowerCase().includes(filterTerm.toLowerCase()) || 
                          (item.category && item.category.toLowerCase().includes(filterTerm.toLowerCase()));

      return matchesStatus && matchSearch;
    });

    if (activeCases.length === 0) {
      container.innerHTML = `
        <div class="col-span-full py-12 flex flex-col items-center text-center justify-center border border-dashed border-slate-800 rounded-2xl bg-slate-950/20">
          <i data-lucide="alert-circle" class="w-10 h-10 text-slate-600 mb-3"></i>
          <p class="text-sm font-cyber font-medium text-slate-400">No synchronized case matches found in databases.</p>
          <span class="text-xs text-slate-600 mt-1">Adjust search tags or initialize a new classified case vector.</span>
        </div>
      `;
      triggerIconBoot();
      return;
    }

    activeCases.forEach((item) => {
      const card = document.createElement("div");
      
      // Select appropriate visual badge colors classes
      let badgeCol = "badge-glow-medium";
      if (item.priority === "CRITICAL") badgeCol = "badge-glow-critical";
      else if (item.priority === "HIGH") badgeCol = "badge-glow-high";
      else if (item.priority === "LOW") badgeCol = "badge-glow-low";

      card.className = "bg-slate-900/20 hover:bg-slate-900/40 border border-[#151c2d] hover:border-cyan-500/30 rounded-2xl p-6 relative overflow-hidden transition-all flex flex-col justify-between group cursor-pointer glass-panel-hover";
      card.setAttribute("data-id", item.id);
      
      card.innerHTML = `
        <div>
          <div class="flex items-start justify-between mb-4">
            <span class="text-[10px] font-mono text-slate-400 tracking-widest uppercase">${item.id}</span>
            <span class="text-[9px] font-cyber font-bold px-2 py-0.5 rounded-full uppercase ${badgeCol}">${item.priority}</span>
          </div>
          <h4 class="font-cyber font-bold text-base text-slate-100 group-hover:text-cyan-400 tracking-wide transition-colors">${item.title}</h4>
          <p class="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">${item.description}</p>
        </div>
        
        <div class="mt-6 pt-4 border-t border-slate-800/55 flex items-center justify-between text-[11px] font-mono text-slate-500">
          <div class="flex items-center space-x-1">
            <i data-lucide="users" class="w-3.5 h-3.5"></i>
            <span>${item.suspectsCount} Suspects</span>
          </div>
          <div class="flex items-center space-x-1">
            <i data-lucide="file" class="w-3.5 h-3.5"></i>
            <span>${item.evidenceCount} Evidence</span>
          </div>
        </div>
      `;

      // Set card details click redirect action
      card.addEventListener("click", () => {
        openCaseDetails(item.id);
      });

      container.appendChild(card);
    });

    triggerIconBoot();
  }

  // Monitor Search queries inputs changing
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      renderCasesRegistry(e.target.value);
    });
  }

  // Global Search monitor redirecting to cases search
  if (globalSearchInput) {
    globalSearchInput.addEventListener("input", (e) => {
      // Force transition to Cases Registry screen with filtered term
      const casesBtn = document.getElementById("nav-cases");
      if (casesBtn) {
        casesBtn.click();
      }
      if (searchInput) {
        searchInput.value = e.target.value;
        const event = new Event('input', { bubbles: true });
        searchInput.dispatchEvent(event);
      }
    });
  }


  // ================= CASE DETAIL DRILLDOWN MODULE =================
  window.openCaseDetails = function (caseId) {
    const caseItem = casesData.find(c => c.id === caseId);
    if (!caseItem) return;

    currentSelectedCaseId = caseId;

    // Show drilldown viewport section, hide main container cards registry list
    const drilldownSection = document.getElementById("cases-drilldown-subpage");
    if (drilldownSection) {
      drilldownSection.classList.remove("hidden");
    }
    if (container) {
      container.classList.add("hidden");
    }

    // Populate metadata details fields markup inside drilldown panel
    document.getElementById("drilldown-case-id").textContent = caseItem.id;
    document.getElementById("drilldown-case-status").textContent = caseItem.status;
    document.getElementById("drilldown-case-title").textContent = caseItem.title;
    document.getElementById("drilldown-case-summary").textContent = caseItem.description;
    document.getElementById("drilldown-case-lead").textContent = caseItem.lead;

    // Visual indicators checks for statuses and severity levels
    const statusEl = document.getElementById("drilldown-case-status");
    if (statusEl) {
      statusEl.className = "text-xs font-cyber font-bold px-2.5 py-1 rounded border uppercase tracking-widest";
      if (caseItem.status === "Open") {
        statusEl.classList.add("bg-red-500/10", "text-red-400", "border-red-500/20");
      } else if (caseItem.status === "Pending") {
        statusEl.classList.add("bg-amber-500/10", "text-amber-400", "border-amber-500/20");
      } else {
        statusEl.classList.add("bg-emerald-500/10", "text-emerald-400", "border-emerald-500/20");
      }
    }

    // Interactive custom charts or indicators updating per case selection
    const riskGauge = document.querySelector("#cases-drilldown-subpage h4[id='drilldown-case-title'] + p + div + div");
    // Just mock sub-panels details update
    const statsIndicators = document.querySelectorAll("#cases-drilldown-subpage .grid > div h5");
    statsIndicators.forEach((el, index) => {
      // Custom updates details depending on item selections
    });

    triggerIconBoot();
  };

  window.closeCaseDetails = function () {
    const drilldownSection = document.getElementById("cases-drilldown-subpage");
    if (drilldownSection) {
      drilldownSection.classList.add("hidden");
    }
    if (container) {
      container.classList.remove("hidden");
    }
    currentSelectedCaseId = null;
    triggerIconBoot();
  };


  // ================= CREATE CASE MODAL OVERLAY MANAGER =================
  const initCaseBtn = document.getElementById("dash-btn-init-case");
  const createCaseBtn = document.getElementById("cases-btn-create");
  const modalContainer = document.getElementById("create-case-modal");
  const modalCloseBtn = document.getElementById("modal-btn-close");
  const modalCancelBtn = document.getElementById("modal-btn-cancel");
  const createForm = document.getElementById("create-case-form");

  function openCreateModal() {
    if (!modalContainer) return;
    modalContainer.classList.remove("hidden");
    
    // Generate new secure transaction sequence number
    const nextIdNumber = Math.floor(Math.random() * 889) + 110;
    const trackingIdInput = document.getElementById("modal-case-number");
    if (trackingIdInput) {
      trackingIdInput.value = `EAI-2026-${nextIdNumber}`;
    }
    triggerIconBoot();
  }

  function closeCreateModal() {
    if (!modalContainer) return;
    modalContainer.classList.add("hidden");
    if (createForm) {
      createForm.reset();
    }
  }

  if (initCaseBtn) initCaseBtn.addEventListener("click", openCreateModal);
  if (createCaseBtn) createCaseBtn.addEventListener("click", openCreateModal);
  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeCreateModal);
  if (modalCancelBtn) modalCancelBtn.addEventListener("click", closeCreateModal);

  // Form Submission
  if (createForm) {
    createForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const caseTitle = document.getElementById("modal-case-title").value;
      const casePriority = document.getElementById("modal-case-priority").value;
      const caseNumber = document.getElementById("modal-case-number").value;
      const caseStatus = document.getElementById("modal-case-status").value;
      const caseLead = document.getElementById("modal-case-lead").value;
      const caseDescription = document.getElementById("modal-case-desc").value;

      const newCase = {
        id: caseNumber,
        title: caseTitle,
        priority: casePriority,
        status: caseStatus,
        description: caseDescription,
        lead: caseLead || "Sarah Chen",
        createdDate: "Jun 05, 2026",
        evidenceCount: Math.floor(Math.random() * 5) + 1,
        suspectsCount: Math.floor(Math.random() * 3),
        timelineEvents: Math.floor(Math.random() * 4) + 1,
        reportsCount: 0,
        rating: Math.floor(Math.random() * 60) + 30,
        category: "System Core"
      };

      // Push and persist
      casesData.unshift(newCase);
      localStorage.setItem(STORAGE_KEY_CASES, JSON.stringify(casesData));

      // Refresh listings
      renderCasesRegistry();
      initializeDashboardStats();
      populateReportSelector();

      // Show intelligence feed updates
      showToast(`Case ${newCase.id} successfully compiled and online.`, "emerald");
      closeCreateModal();
    });
  }


  // ================= DRAGGABLE FORENSIC BOARD NODE GRAPH MODULE =================
  const mapWorkspace = document.querySelector("#page-investigation .relative.min-h-\\[480px\\]");
  if (mapWorkspace) {
    const nodes = mapWorkspace.querySelectorAll(".absolute.cursor-move");
    const svgEl = mapWorkspace.querySelector("svg");
    const lines = svgEl ? svgEl.querySelectorAll("line") : [];

    function bindDraggableBehavior(node) {
      let isDragging = false;
      let startX, startY;

      node.addEventListener("mousedown", (e) => {
        // Only target element click actions
        if (e.target.closest("button") || e.target.closest("a")) return;
        
        isDragging = true;
        node.style.cursor = "grabbing";
        
        // Convert any percentage / relative right/bottom to absolute pixels on first touch
        const currentLeft = node.offsetLeft;
        const currentTop = node.offsetTop;
        node.style.left = `${currentLeft}px`;
        node.style.top = `${currentTop}px`;
        node.style.right = "auto";
        node.style.bottom = "auto";
        node.style.transform = "none";

        // Compute offset mapping
        startX = e.clientX - currentLeft;
        startY = e.clientY - currentTop;
        
        e.preventDefault();
      });

      document.addEventListener("mousemove", (e) => {
        if (!isDragging) return;

        // Constraint workspace bounding dimensions
        const rect = mapWorkspace.getBoundingClientRect();
        let targetX = e.clientX - startX;
        let targetY = e.clientY - startY;

        // Standardize safety ranges coordinates
        const maxX = rect.width - node.offsetWidth - 20;
        const maxY = rect.height - node.offsetHeight - 20;
        
        if (targetX < 10) targetX = 10;
        if (targetX > maxX) targetX = maxX;
        if (targetY < 10) targetY = 10;
        if (targetY > maxY) targetY = maxY;

        node.style.left = `${targetX}px`;
        node.style.top = `${targetY}px`;

        // Dynamic SVG Connecting Vector Lines recalculation
        updateSvgVectorConnections();
      });

      document.addEventListener("mouseup", () => {
        if (isDragging) {
          isDragging = false;
          node.style.cursor = "grab";
        }
      });
    }

    // Apply drag listeners to original nodes
    nodes.forEach((node) => {
      bindDraggableBehavior(node);
    });

    // Recalculates dynamically drawn connecting nodes pointers using roles-mapping
    function updateSvgVectorConnections() {
      if (!svgEl || lines.length === 0) return;

      const nodeCentral = mapWorkspace.querySelector('[data-node="central"]');
      const nodeBreach = mapWorkspace.querySelector('[data-node="breach"]');
      const nodeSuspect = mapWorkspace.querySelector('[data-node="suspect"]');
      const nodeEvidence = mapWorkspace.querySelector('[data-node="evidence"]');
      
      if (nodeCentral) {
        const cX0 = nodeCentral.offsetLeft + (nodeCentral.offsetWidth / 2);
        const cY0 = nodeCentral.offsetTop + (nodeCentral.offsetHeight / 2);

        if (nodeBreach && lines[0]) {
          const cX1 = nodeBreach.offsetLeft + (nodeBreach.offsetWidth / 2);
          const cY1 = nodeBreach.offsetTop + (nodeBreach.offsetHeight / 2);
          lines[0].setAttribute("x1", cX1);
          lines[0].setAttribute("y1", cY1);
          lines[0].setAttribute("x2", cX0);
          lines[0].setAttribute("y2", cY0);
        }
        if (nodeSuspect && lines[1]) {
          const cX2 = nodeSuspect.offsetLeft + (nodeSuspect.offsetWidth / 2);
          const cY2 = nodeSuspect.offsetTop + (nodeSuspect.offsetHeight / 2);
          lines[1].setAttribute("x1", cX0);
          lines[1].setAttribute("y1", cY0);
          lines[1].setAttribute("x2", cX2);
          lines[1].setAttribute("y2", cY2);
        }
        if (nodeEvidence && lines[2]) {
          const cX3 = nodeEvidence.offsetLeft + (nodeEvidence.offsetWidth / 2);
          const cY3 = nodeEvidence.offsetTop + (nodeEvidence.offsetHeight / 2);
          lines[2].setAttribute("x1", cX0);
          lines[2].setAttribute("y1", cY0);
          lines[2].setAttribute("x2", cX3);
          lines[2].setAttribute("y2", cY3);
        }
      }
    }

    // ================= BOARD PANEL CUSTOM ZOOM ACTIONS =================
    let boardScale = 1;
    const zoomInBtn = document.getElementById("board-zoom-in");
    const zoomOutBtn = document.getElementById("board-zoom-out");
    const zoomResetBtn = document.getElementById("board-zoom-reset");
    const zoomContainer = mapWorkspace.querySelector(".relative.w-full.h-\\[360px\\]");
    
    if (zoomInBtn && zoomContainer) {
      zoomInBtn.addEventListener("click", () => {
        boardScale = Math.min(boardScale + 0.1, 1.8);
        zoomContainer.style.transform = `scale(${boardScale})`;
        showToast(`Interface zoom factor set to ${Math.round(boardScale * 100)}%`, "cyan");
      });
    }
    if (zoomOutBtn && zoomContainer) {
      zoomOutBtn.addEventListener("click", () => {
        boardScale = Math.max(boardScale - 0.1, 0.6);
        zoomContainer.style.transform = `scale(${boardScale})`;
        showToast(`Interface zoom factor set to ${Math.round(boardScale * 100)}%`, "cyan");
      });
    }
    if (zoomResetBtn && zoomContainer) {
      zoomResetBtn.addEventListener("click", () => {
        boardScale = 1;
        zoomContainer.style.transform = "none";
        showToast("Interface display scale metrics returned to default.", "cyan");
      });
    }

    // ================= ADD CUSTOM NETWORK NODE VECTOR =================
    const addNodeBtn = document.getElementById("board-add-node");
    if (addNodeBtn && zoomContainer) {
      addNodeBtn.addEventListener("click", () => {
        const randomNames = [
          { title: "Proxy Gateway IP", sub: "192.168.42.105", icon: "server", borderClass: "border-slate-800", textClass: "text-slate-300" },
          { title: "Distributed Ledger", sub: "Hash block signature", icon: "database", borderClass: "border-amber-500/30", textClass: "text-amber-400" },
          { title: "Subnet Leak", sub: "Helsinki VPN Tunnel", icon: "globe", borderClass: "border-cyan-500/30", textClass: "text-cyan-400" },
          { title: "Malware Payload", sub: "T-80 Trojan", icon: "activity", borderClass: "border-red-500/30", textClass: "text-red-400" }
        ];

        const itemInfo = randomNames[Math.floor(Math.random() * randomNames.length)];
        
        const newNode = document.createElement("div");
        newNode.className = `absolute bg-[#090b11] border ${itemInfo.borderClass} p-3 rounded-xl max-w-[150px] z-10 cursor-grab text-center`;
        
        // Randomly scatter in active board bounds
        const ranX = Math.floor(Math.random() * 250) + 40;
        const ranY = Math.floor(Math.random() * 180) + 40;
        
        newNode.style.left = `${ranX}px`;
        newNode.style.top = `${ranY}px`;
        newNode.style.right = "auto";
        newNode.style.bottom = "auto";
        newNode.style.transform = "none";

        newNode.innerHTML = `
          <div class="w-8 h-8 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center mb-1.5 mx-auto">
            <i data-lucide="${itemInfo.icon}" class="w-4 h-4 ${itemInfo.textClass}"></i>
          </div>
          <span class="text-[8px] font-mono uppercase opacity-75 ${itemInfo.textClass}">${itemInfo.title}</span>
          <p class="text-[11px] font-cyber font-medium mt-0.5 text-slate-100">${itemInfo.sub}</p>
        `;

        zoomContainer.appendChild(newNode);
        
        // Make the newly added node draggable instantly
        bindDraggableBehavior(newNode);
        
        // Redraw icons
        triggerIconBoot();

        // Feed toast alert
        showToast(`Dynamic investigative node vector [${itemInfo.title}] established.`, "emerald");
      });
    }

    // Listen to container resizing
    window.addEventListener("resize", updateSvgVectorConnections);
    setTimeout(updateSvgVectorConnections, 500); // Initial alignment boot sync
  }


  // ================= INTELLIGENT REPORTS CENTER MODULE =================
  const reportForm = document.getElementById("report-generator-form");
  const selectReportCase = document.getElementById("report-case-select");
  const reportsContainer = document.querySelector("#page-reports .lg\\:col-span-2 .space-y-4");

  function populateReportSelector() {
    if (!selectReportCase) return;
    selectReportCase.innerHTML = "";

    casesData.forEach((item) => {
      const option = document.createElement("option");
      option.value = item.id;
      option.textContent = `${item.title} (${item.status})`;
      selectReportCase.appendChild(option);
    });
  }

  if (reportForm) {
    reportForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const selectedId = selectReportCase.value;
      const targetCase = casesData.find(c => c.id === selectedId);

      if (!targetCase) return;

      // Build new simulated compiled intelligent dossier PDF index
      const randReportNum = Math.floor(Math.random() * 8) + 1;
      const randKb = Math.floor(Math.random() * 400) + 100;
      const reportName = `${targetCase.title} — AI Audited Intelligence Report`;

      const repCard = document.createElement("div");
      repCard.className = "bg-[#0c0f17] border border-slate-800/80 hover:border-cyan-500/20 rounded-xl p-4 flex items-center justify-between transition-all";
      
      const today = new Date();
      const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const dateStr = `${monthNames[today.getMonth()]} ${today.getDate()}, ${today.getFullYear()}`;

      repCard.innerHTML = `
        <div class="flex items-center space-x-4">
          <div class="p-2 bg-gradient-to-br from-cyan-950/80 to-purple-950/80 border border-cyan-500/20 text-cyan-400 rounded-lg">
            <i data-lucide="archive" class="w-5 h-5 animate-pulse"></i>
          </div>
          <div>
            <span class="text-[9px] font-mono text-cyan-400 uppercase">${targetCase.id}-R${randReportNum}</span>
            <h5 class="text-xs font-cyber font-bold text-slate-200 mt-0.5">${reportName}</h5>
            <div class="flex items-center space-x-2 text-[9px] font-mono text-slate-500 mt-1">
              <span>Size: ${randKb} KB</span>
              <span>•</span>
              <span>Compiled: ${dateStr}</span>
            </div>
          </div>
        </div>
        <button class="p-2 border border-slate-800 hover:border-cyan-500/20 text-slate-400 hover:text-cyan-400 rounded-lg bg-slate-950/40 transition-all cursor-pointer" onclick="showToast('Export protocol initiated. Raw dossier data stream downloaded.', 'cyan')">
          <i data-lucide="download" class="w-4 h-4"></i>
        </button>
      `;

      if (reportsContainer) {
        reportsContainer.appendChild(repCard);
      }

      showToast("Classified PDF report compile sequence succeeded.", "emerald");
      triggerIconBoot();
    });
  }


  // ================= CONFIG INTERVENE SETTINGS SYSTEM =================
  const themeMidnightBtn = document.getElementById("theme-btn-midnight");
  const themeAbyssBtn = document.getElementById("theme-btn-abyss");
  const themeNavyBtn = document.getElementById("theme-btn-navy");
  const STORAGE_KEY_THEME = "EAI_ACTIVE_THEME";

  const themeStyles = {
    midnight: "",
    abyss: `
      :root {
        --neon-cyan: #a855f7;
        --neon-cyan-glow: rgba(168, 85, 247, 0.35);
        --border-neon: rgba(168, 85, 247, 0.15);
        --border-neon-active: rgba(168, 85, 247, 0.4);
      }
      .text-cyan-400, .text-cyan-500, #sidebar-ai-bar { color: #a855f7 !important; background-color: #a855f7 !important; }
      .bg-cyan-500, .bg-cyan-600 { background-color: #a855f7 !important; background-image: none !important; }
      .bg-cyan-950\\/20, .bg-cyan-950\\/40 { background-color: rgba(168, 85, 247, 0.1) !important; }
      .border-cyan-500\\/10, .border-cyan-500\\/20, .border-cyan-500\\/30 { border-color: rgba(168, 85, 247, 0.25) !important; }
      .shadow-\\[0_0_15px_rgba\\(6\\,182\\,212\\,0\\.25\\)\\] { box-shadow: 0 0 15px rgba(168, 85, 247, 0.4) !important; }
      #realtime-date { color: #a855f7 !important; }
    `,
    navy: `
      :root {
        --neon-cyan: #2563eb;
        --neon-cyan-glow: rgba(37, 99, 235, 0.35);
        --border-neon: rgba(37, 99, 235, 0.15);
        --border-neon-active: rgba(37, 99, 235, 0.4);
      }
      .text-cyan-400, .text-cyan-500, #sidebar-ai-bar { color: #3b82f6 !important; background-color: #3b82f6 !important; }
      .bg-cyan-500, .bg-cyan-600 { background-color: #2563eb !important; background-image: none !important; }
      .bg-cyan-950\\/20, .bg-cyan-950\\/40 { background-color: rgba(37, 99, 235, 0.1) !important; }
      .border-cyan-500\\/10, .border-cyan-500\\/20, .border-cyan-500\\/30 { border-color: rgba(37, 99, 235, 0.25) !important; }
      .shadow-\\[0_0_15px_rgba\\(6\\,182\\,212\\,0\\.25\\)\\] { box-shadow: 0 0 15px rgba(37, 99, 235, 0.4) !important; }
      #realtime-date { color: #3b82f6 !important; }
    `
  };

  function applyTheme(themeName) {
    let styleEl = document.getElementById("theme-overrides");
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = "theme-overrides";
      document.head.appendChild(styleEl);
    }
    styleEl.innerHTML = themeStyles[themeName] || "";
    localStorage.setItem(STORAGE_KEY_THEME, themeName);

    // Update active visual borders of buttons in settings UI
    const themeBtns = {
      midnight: themeMidnightBtn,
      abyss: themeAbyssBtn,
      navy: themeNavyBtn
    };

    Object.keys(themeBtns).forEach((key) => {
      const btn = themeBtns[key];
      if (btn) {
        if (key === themeName) {
          // Add border glow classes depending on active theme name
          if (themeName === "abyss") {
            btn.className = "border-2 border-purple-500 bg-slate-950/80 p-3 rounded-xl flex flex-col items-center cursor-pointer transition-all";
          } else if (themeName === "navy") {
            btn.className = "border-2 border-blue-600 bg-slate-950/80 p-3 rounded-xl flex flex-col items-center cursor-pointer transition-all";
          } else {
            btn.className = "border-2 border-cyan-500 bg-slate-950/80 p-3 rounded-xl flex flex-col items-center cursor-pointer transition-all";
          }
        } else {
          // Set inactive border styling
          let borderCol = "border-slate-800 hover:border-cyan-500/20";
          if (key === "abyss") borderCol = "border-slate-800 hover:border-purple-500/30";
          if (key === "navy") borderCol = "border-slate-800 hover:border-blue-600/30";
          btn.className = `border ${borderCol} bg-slate-950/80 p-3 rounded-xl flex flex-col items-center cursor-pointer transition-all`;
        }
      }
    });
  }

  if (themeMidnightBtn) {
    themeMidnightBtn.addEventListener("click", () => {
      applyTheme("midnight");
      showToast("Midnight-Cyan theme protocol activated.", "cyan");
    });
  }
  if (themeAbyssBtn) {
    themeAbyssBtn.addEventListener("click", () => {
      applyTheme("abyss");
      showToast("Abyss-Purple theme protocol activated.", "pink");
    });
  }
  if (themeNavyBtn) {
    themeNavyBtn.addEventListener("click", () => {
      applyTheme("navy");
      showToast("Deep Navy theme protocol activated.", "cyan");
    });
  }

  // Load saved theme dynamic override
  const savedTheme = localStorage.getItem(STORAGE_KEY_THEME) || "midnight";
  applyTheme(savedTheme);


  // ================= WIRE EXISTING EXPORT/DOWNLOAD BUTTON CLICKS =================
  const boundDossierDownloads = document.querySelectorAll("#page-reports .p-2.border.border-slate-800.hover\\:border-cyan-500\\/20");
  boundDossierDownloads.forEach((btn) => {
    btn.addEventListener("click", () => {
      const h5El = btn.closest(".bg-\\[\\#0c0f17\\]") ? btn.closest(".bg-\\[\\#0c0f17\\]").querySelector("h5") : null;
      const title = h5El ? h5El.textContent : "Intelligence Dossier";
      showToast(`Initiating raw encrypted binary download stream: [${title}]`, "cyan");
    });
  });


  const saveSettingsBtn = document.getElementById("settings-btn-save");
  if (saveSettingsBtn) {
    saveSettingsBtn.addEventListener("click", () => {
      const inputName = document.getElementById("settings-username").value || "Agent EAI-7734";
      const inputEmail = document.getElementById("settings-email").value || "agent@evidence.ai";

      const updatedUser = {
        email: inputEmail,
        username: inputName,
        clearance: "Top Secret"
      };

      // Set state and storage
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(updatedUser));

      // Side indicators syncs updates
      const nameSidebar = document.getElementById("sidebar-user-name");
      if (nameSidebar) {
        nameSidebar.textContent = updatedUser.username;
      }

      showToast("Workspace configuration preferences saved correctly.", "emerald");
    });
  }


  // ================= LUCIDE UTILITY ACCORD BOOTER =================
  function triggerIconBoot() {
    if (typeof lucide !== "undefined") {
      lucide.createIcons();
    }
  }

  // Pre-boot triggers initial elements
  initializeDashboardStats();
  renderCasesRegistry();
  populateReportSelector();
  triggerIconBoot();
});
