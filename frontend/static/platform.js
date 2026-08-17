(() => {
  const $ = (id) => document.getElementById(id);
  const lang = () => window.getPlantLang?.() || "ar";
  const esc = (value) =>
    String(value ?? "").replace(/[&<>'"]/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "'": "&#39;",
      '"': "&quot;",
    })[ch]);


  function experienceMode() {
    return document.body?.dataset.experienceMode || "simple";
  }

  const PLANT_AR = {
    Apple: "تفاح",
    Blueberry: "توت أزرق",
    "Cherry_(including_sour)": "كرز",
    "Corn_(maize)": "ذرة",
    Grape: "عنب",
    Orange: "برتقال",
    Peach: "خوخ",
    "Pepper,_bell": "فلفل حلو",
    Potato: "بطاطس",
    Raspberry: "توت العليق",
    Soybean: "فول الصويا",
    Squash: "قرع",
    Strawberry: "فراولة",
    Tomato: "طماطم",
    Coffee: "قهوة",
  };

  const CONDITION_AR = {
    healthy: "سليم",
    Apple_scab: "جرب التفاح",
    Black_rot: "العفن الأسود",
    Cedar_apple_rust: "صدأ الأرز والتفاح",
    Powdery_mildew: "البياض الدقيقي",
    Cercospora_leaf_spot: "تبقع السركسبورا",
    "Cercospora_leaf_spot Gray_leaf_spot": "تبقع السركسبورا / التبقع الرمادي",
    Common_rust: "الصدأ الشائع",
    Northern_Leaf_Blight: "لفحة الأوراق الشمالية",
    "Esca_(Black_Measles)": "إسكا / الحصبة السوداء",
    "Leaf_blight_(Isariopsis_Leaf_Spot)": "لفحة الأوراق",
    "Haunglongbing_(Citrus_greening)": "اخضرار الحمضيات",
    Bacterial_spot: "التبقع البكتيري",
    Early_blight: "اللفحة المبكرة",
    Late_blight: "اللفحة المتأخرة",
    Leaf_Mold: "عفن الأوراق",
    Septoria_leaf_spot: "تبقع السبتوريا",
    "Spider_mites Two-spotted_spider_mite": "العنكبوت الأحمر ذو البقعتين",
    Target_Spot: "التبقع الهدف",
    Tomato_Yellow_Leaf_Curl_Virus: "فيروس تجعد واصفرار أوراق الطماطم",
    Tomato_mosaic_virus: "فيروس موزاييك الطماطم",
    Coffee_Leaf_Rust: "صدأ أوراق القهوة",
    Cercospora: "سركسبورا",
    Phoma: "فوما",
    Leaf_Miner: "حفار الأوراق",
    Red_Spider_Mite: "العنكبوت الأحمر",
    Sooty_Mold: "العفن الهبابي",
    Algal_Leaf_Spot: "التبقع الطحلبي",
    Boron_Deficiency: "نقص البورون",
    Calcium_Deficiency: "نقص الكالسيوم",
    Iron_Deficiency: "نقص الحديد",
    Magnesium_Deficiency: "نقص المغنيسيوم",
    Manganese_Deficiency: "نقص المنغنيز",
    Nitrogen_Deficiency: "نقص النيتروجين",
    Phosphorus_Deficiency: "نقص الفوسفور",
    Potassium_Deficiency: "نقص البوتاسيوم",
  };

  function prettifyToken(value) {
    return String(value || "")
      .replaceAll("_", " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function friendlyClass(value) {
    const raw = String(value || "").trim();
    if (!raw || raw === "—") return "—";

    const parts = raw.split("___");
    if (parts.length >= 2) {
      const plantRaw = parts[0];
      const conditionRaw = parts.slice(1).join("___");

      if (lang() === "ar") {
        const plant = PLANT_AR[plantRaw] || prettifyToken(plantRaw);
        const condition =
          CONDITION_AR[conditionRaw] ||
          CONDITION_AR[prettifyToken(conditionRaw).replaceAll(" ", "_")] ||
          prettifyToken(conditionRaw);
        return `${plant} — ${condition}`;
      }

      return `${prettifyToken(plantRaw)} — ${prettifyToken(conditionRaw)}`;
    }

    return prettifyToken(raw);
  }

  function friendlyIssue(value) {
    const ar = {
      plant_wrong: "اسم النبتة خطأ",
      disease_wrong: "التشخيص خطأ",
      should_reject: "كان يجب رفض الصورة",
      other: "سبب آخر",
    };
    const en = {
      plant_wrong: "Wrong plant",
      disease_wrong: "Wrong diagnosis",
      should_reject: "Image should have been rejected",
      other: "Other",
    };
    if (!value) return "—";
    return (lang() === "ar" ? ar : en)[value] || prettifyToken(value);
  }

  function friendlyVerdict(value) {
    if (value === "correct") return lang() === "ar" ? "صحيحة" : "Correct";
    if (value === "incorrect") return lang() === "ar" ? "غير صحيحة" : "Incorrect";
    return prettifyToken(value);
  }

  function friendlyTool(value) {
    const ar = {
      batch_analyzer: "تحليل مجموعة صور",
      model_playground: "فحص النموذج",
      consensus_lab: "رأي الذكاء المتعدد",
      ood_playground: "اختبار قبول الصور",
      gradcam_lab: "مختبر خريطة التركيز",
      similarity_lab: "البحث بالصور المتشابهة",
    };
    return lang() === "ar" ? (ar[value] || prettifyToken(value)) : prettifyToken(value);
  }

  function friendlyStatus(value) {
    const ar = {
      accepted: "مقبولة",
      rejected: "مرفوضة",
      error: "خطأ",
      ready: "جاهز",
      running: "قيد التشغيل",
    };
    return lang() === "ar" ? (ar[value] || prettifyToken(value)) : prettifyToken(value);
  }

  function friendlyError(value) {
    const ar = {
      NOT_A_LEAF_CLOSEUP: "ليست لقطة ورقة مناسبة",
      OUT_OF_SCOPE_OR_UNCERTAIN: "خارج النطاق أو غير مؤكدة",
      QUALITY_REJECTED: "جودة الصورة غير كافية",
      NETWORK_ERROR: "مشكلة اتصال",
      AUTH_REQUIRED: "يلزم تسجيل الدخول",
    };
    if (!value) return "—";
    return lang() === "ar" ? (ar[value] || prettifyToken(value)) : prettifyToken(value);
  }

  function friendlyPlant(value) {
    const raw = String(value || "").trim();
    if (!raw) return "—";
    return lang() === "ar"
      ? (PLANT_AR[raw] || prettifyToken(raw))
      : prettifyToken(raw);
  }

  function friendlySymptom(value) {
    const raw = String(value || "").trim();
    const ar = {
      healthy: "سليم",
      green: "أخضر",
      rust: "صدأ",
      orange: "برتقالي",
      brown_spots: "بقع بنية",
      spots: "تبقع",
      dry_edges: "حواف جافة",
      burned_edges: "حواف محترقة",
      brown_edges: "حواف بنية",
      necrosis: "أنسجة جافة أو ميتة",
      lines: "خطوط أو أنفاق",
      leaf_damage: "تلف في الورقة",
      powder: "مسحوق / بياض",
      surface_growth: "نمو سطحي",
      white_gray: "أبيض / رمادي",
      lesions: "بقع أو آفات",
      yellowing: "اصفرار",
      chlorosis: "كلوروز",
      curling: "تجعد",
      mosaic: "موزاييك",
      tunnels: "أنفاق",
      speckling: "تنقيط",
      fine_damage: "تلف دقيق أو تنقيط",
      leaf_miner: "حفار أوراق",
      mite: "أكاروس / عنكبوت دقيق",
      mold: "عفن",
      deficiency: "نقص عنصر",
      blight: "لفحة",
      black_rot: "عفن أسود",
      scab: "جرب",
      bacterial_spot: "تبقع بكتيري",
      algal_spot: "تبقع طحلبي",
    };
    return lang() === "ar"
      ? (ar[raw] || prettifyToken(raw))
      : prettifyToken(raw);
  }

  function friendlyCatalogStatus(value) {
    const raw = String(value || "").trim().toLowerCase();
    if (!raw) return "—";
    if (lang() !== "ar") return prettifyToken(value);

    const ar = {
      healthy: "سليم",
      disease: "مرض",
      diseased: "مصاب",
      infected: "مصاب",
      condition: "حالة",
      deficiency: "نقص عنصر",
      pest: "آفة",
      possible_condition: "حالة محتملة",
    };
    return ar[raw.replace(/\s+/g, "_")] || prettifyToken(value);
  }

  function friendlyEnvironment(value) {
    const raw = String(value || "").trim();
    if (!raw) {
      return lang() === "ar" ? "غير محدد" : "Not specified";
    }
    const ar = {
      indoor: "داخل المنزل",
      outdoor: "خارجي",
      greenhouse: "بيت محمي",
    };
    const en = {
      indoor: "Indoor",
      outdoor: "Outdoor",
      greenhouse: "Greenhouse",
    };
    return (lang() === "ar" ? ar : en)[raw] || prettifyToken(raw);
  }

  function refreshFriendlyLabels() {
    document.querySelectorAll(".friendly-class-label[data-raw-class]").forEach((el) => {
      el.textContent = friendlyClass(el.dataset.rawClass);
    });
    document.querySelectorAll("option[data-raw-class]").forEach((el) => {
      el.textContent = friendlyClass(el.dataset.rawClass);
    });
    document.querySelectorAll(".friendly-issue[data-issue]").forEach((el) => {
      el.textContent = friendlyIssue(el.dataset.issue);
    });
    document.querySelectorAll(".friendly-verdict[data-verdict]").forEach((el) => {
      el.textContent = friendlyVerdict(el.dataset.verdict);
    });
    document.querySelectorAll(".friendly-tool[data-tool-name]").forEach((el) => {
      el.textContent = friendlyTool(el.dataset.toolName);
    });
    document.querySelectorAll(".friendly-status[data-status]").forEach((el) => {
      el.textContent = friendlyStatus(el.dataset.status);
    });
    document.querySelectorAll(".friendly-error[data-error-code]").forEach((el) => {
      el.textContent = friendlyError(el.dataset.errorCode);
    });
    document.querySelectorAll(".friendly-environment[data-environment]").forEach((el) => {
      el.textContent = friendlyEnvironment(el.dataset.environment);
    });
    document.querySelectorAll(".friendly-plant-label[data-plant-name]").forEach((el) => {
      el.textContent = friendlyPlant(el.dataset.plantName);
    });
    document.querySelectorAll(".friendly-symptom[data-symptom]").forEach((el) => {
      el.textContent = friendlySymptom(el.dataset.symptom);
    });
    document.querySelectorAll(".friendly-catalog-status[data-status-name]").forEach((el) => {
      el.textContent = friendlyCatalogStatus(el.dataset.statusName);
    });
  }

  function humanConsensus(label) {
    const value = String(label || "").toLowerCase();
    if (value.includes("high") || value.includes("strong")) {
      return lang() === "ar" ? "اتفاق قوي بين الأدلة" : "Strong evidence agreement";
    }
    if (value.includes("medium") || value.includes("moderate")) {
      return lang() === "ar" ? "اتفاق متوسط — راجع النتيجة" : "Moderate agreement — review result";
    }
    if (value.includes("low") || value.includes("weak")) {
      return lang() === "ar" ? "اتفاق ضعيف — يفضّل المراجعة" : "Weak agreement — review recommended";
    }
    return label || (lang() === "ar" ? "غير محدد" : "Unspecified");
  }

  function technicalDetails(payload) {
    return "";
  }

  async function readJson(response) {
    try {
      return await response.json();
    } catch {
      return { error: `HTTP ${response.status}` };
    }
  }

  function busy(button, isBusy, label = "") {
    if (!button) return;
    if (isBusy) {
      button.dataset.originalText = button.textContent;
      button.disabled = true;
      button.textContent =
        label || (lang() === "ar" ? "جاري التنفيذ…" : "Working…");
    } else {
      button.disabled = false;
      button.textContent = button.dataset.originalText || button.textContent;
    }
  }


  refreshFriendlyLabels();
  window.addEventListener("plant:language", refreshFriendlyLabels);

  // Simple / Professional experience mode
  $("experienceModeToggle")?.addEventListener("click", async () => {
    const button = $("experienceModeToggle");
    const current = button.dataset.mode || experienceMode();
    const next = current === "pro" ? "simple" : "pro";
    busy(
      button,
      true,
      next === "pro"
        ? (lang() === "ar" ? "تفعيل الاحترافي…" : "Enabling Pro…")
        : (lang() === "ar" ? "تفعيل العادي…" : "Enabling Simple…")
    );

    const response = await fetch("/api/v1/preferences", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ experience_mode: next }),
    });
    const payload = await readJson(response);

    if (!response.ok) {
      busy(button, false);
      showToast(payload.error || "Could not switch mode", "error");
      return;
    }

    location.reload();
  });

  document.querySelectorAll('input[name="experience_mode_preview"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      document.querySelectorAll(".mode-choice-card").forEach((card) => {
        card.classList.toggle(
          "selected",
          card.querySelector('input[name="experience_mode_preview"]')?.checked === true
        );
      });
      if ($("experienceModeField")) {
        $("experienceModeField").value = radio.value;
      }
    });
  });

  // Dialogs
  document.querySelectorAll("[data-open-dialog]").forEach((button) => {
    button.addEventListener("click", () => {
      const dialog = $(button.dataset.openDialog);
      dialog?.showModal?.();
    });
  });

  document.querySelectorAll("[data-close-dialog]").forEach((button) => {
    button.addEventListener("click", () => {
      $(button.dataset.closeDialog)?.close?.();
    });
  });

  // My Plants
  $("usePlantLocation")?.addEventListener("click", () => {
    if (!navigator.geolocation) {
      showToast(
        lang() === "ar" ? "المتصفح لا يدعم الموقع." : "Geolocation is not supported.",
        "error"
      );
      return;
    }
    const button = $("usePlantLocation");
    busy(button, true, lang() === "ar" ? "جاري تحديد الموقع…" : "Locating…");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        $("plantLatitude").value = position.coords.latitude;
        $("plantLongitude").value = position.coords.longitude;
        if (!$("plantLocation").value) {
          $("plantLocation").value =
            `${position.coords.latitude.toFixed(5)}, ${position.coords.longitude.toFixed(5)}`;
        }
        busy(button, false);
        showToast(lang() === "ar" ? "تم حفظ الإحداثيات في النموذج." : "Coordinates added.");
      },
      () => {
        busy(button, false);
        showToast(
          lang() === "ar" ? "لم يتم منح إذن الموقع." : "Location permission was not granted.",
          "warning"
        );
      }
    );
  });

  $("newPlantForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const button = form.querySelector('button[type="submit"]');
    busy(button, true);

    try {
      const response = await fetch("/api/v1/plants", {
        method: "POST",
        body: new FormData(form),
      });
      const payload = await readJson(response);
      if (!response.ok) throw new Error(payload.error || "Save failed");
      showToast(
        lang() === "ar" ? "تمت إضافة النبتة." : "Plant added."
      );
      setTimeout(() => location.reload(), 350);
    } catch (error) {
      showToast(error.message, "error");
      busy(button, false);
    }
  });

  document.querySelectorAll("[data-delete-plant]").forEach((button) => {
    button.addEventListener("click", async () => {
      const id = button.dataset.deletePlant;
      const ok = confirm(
        lang() === "ar"
          ? "حذف ملف النبتة؟ ستبقى التشخيصات في السجل ولكن بدون ربط."
          : "Delete this plant profile? Diagnoses remain in history but become unlinked."
      );
      if (!ok) return;

      busy(button, true);
      const response = await fetch(`/api/v1/plants/${id}`, {
        method: "DELETE",
      });
      const payload = await readJson(response);
      if (!response.ok) {
        showToast(payload.error || "Delete failed", "error");
        busy(button, false);
        return;
      }
      location.href = "/plants";
    });
  });

  document.querySelectorAll(".save-reminder").forEach((button) => {
    button.addEventListener("click", async () => {
      const form = button.closest(".plant-reminder-form");
      const plantId = form?.dataset.plantId;
      if (!plantId) return;
      busy(button, true);
      const due = form.querySelector(".reminder-date")?.value || "";
      const note = form.querySelector(".reminder-note")?.value || "";
      const response = await fetch(`/api/v1/plants/${plantId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          followup_due_at: due ? due.replace("T", " ") : "",
          followup_note: note,
        }),
      });
      const payload = await readJson(response);
      busy(button, false);
      if (!response.ok) {
        showToast(payload.error || "Could not save reminder", "error");
        return;
      }
      showToast(
        lang() === "ar" ? "تم حفظ موعد المتابعة." : "Follow-up reminder saved."
      );
    });
  });

  $("detailPlantSelect")?.addEventListener("change", async (event) => {
    const select = event.currentTarget;
    const diagnosisId = select.dataset.diagnosisId;
    const response = await fetch(
      `/api/v1/diagnoses/${diagnosisId}/plant`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plant_id: select.value || null,
        }),
      }
    );
    const payload = await readJson(response);
    if (!response.ok) {
      showToast(payload.error || "Could not link plant", "error");
      return;
    }
    showToast(
      lang() === "ar" ? "تم تحديث ربط النبتة." : "Plant link updated."
    );
    setTimeout(() => location.reload(), 350);
  });

  // V10 Diagnosis Intelligence Center
  $("copyDiagnosisSummary")?.addEventListener("click", async (event) => {
    const button = event.currentTarget;
    const ar = lang() === "ar";
    const text = ar
      ? [
          `PlantDiseaseAI — التشخيص #${button.dataset.diagnosisId || ""}`,
          `النبتة: ${button.dataset.plant || "—"}`,
          `النتيجة: ${button.dataset.condition || "—"}`,
          `موثوقية النتيجة: ${button.dataset.reliabilityAr || "—"}`,
          `درجة النموذج: ${button.dataset.modelScore || "—"}`,
          "ملاحظة: درجة النموذج لا تعني شدة المرض.",
        ].join("\n")
      : [
          `PlantDiseaseAI — Diagnosis #${button.dataset.diagnosisId || ""}`,
          `Plant: ${button.dataset.plant || "—"}`,
          `Result: ${button.dataset.condition || "—"}`,
          `Result reliability: ${button.dataset.reliabilityEn || "—"}`,
          `Model score: ${button.dataset.modelScore || "—"}`,
          "Note: model score is not disease severity.",
        ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      showToast(
        ar ? "تم نسخ ملخص التشخيص." : "Diagnosis summary copied."
      );
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();

      showToast(
        ar ? "تم نسخ ملخص التشخيص." : "Diagnosis summary copied."
      );
    }
  });

  const detailFeedbackPanel = $("detailFeedbackPanel");
  let detailFeedbackIssue =
    detailFeedbackPanel?.dataset.currentIssue || "";

  function updateDetailFeedbackUI(verdict = "") {
    const correct = $("detailFeedbackCorrect");
    const incorrect = $("detailFeedbackIncorrect");
    const details = $("detailFeedbackDetails");
    const save = $("detailFeedbackSave");

    correct?.classList.toggle(
      "selected",
      verdict === "correct"
    );
    incorrect?.classList.toggle(
      "selected",
      verdict === "incorrect"
    );

    if (verdict === "incorrect") {
      details?.classList.remove("hidden");
    } else {
      details?.classList.add("hidden");
    }

    document
      .querySelectorAll("[data-detail-feedback-issue]")
      .forEach((button) => {
        button.classList.toggle(
          "selected",
          button.dataset.detailFeedbackIssue === detailFeedbackIssue
        );
      });

    if (save) {
      save.disabled = !detailFeedbackIssue;
    }
  }

  async function saveDetailFeedback({
    verdict,
    issueType = null,
    comment = "",
  }) {
    const panel = $("detailFeedbackPanel");
    const diagnosisId = panel?.dataset.diagnosisId;

    if (!diagnosisId) return false;

    const response = await fetch(
      "/api/v1/feedback",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          diagnosis_id: Number(diagnosisId),
          verdict,
          issue_type: issueType,
          comment,
        }),
      }
    );

    const payload = await readJson(response);

    if (!response.ok) {
      showToast(
        payload.error ||
          (
            lang() === "ar"
              ? "تعذر حفظ التقييم."
              : "Could not save feedback."
          ),
        "error"
      );
      return false;
    }

    const status = $("detailFeedbackStatus");
    status?.classList.remove("hidden");

    showToast(
      lang() === "ar"
        ? "تم حفظ تقييم التشخيص."
        : "Diagnosis feedback saved."
    );

    return true;
  }

  $("detailFeedbackCorrect")?.addEventListener(
    "click",
    async () => {
      detailFeedbackIssue = "";
      updateDetailFeedbackUI("correct");

      const saved = await saveDetailFeedback({
        verdict: "correct",
      });

      if (saved && detailFeedbackPanel) {
        detailFeedbackPanel.dataset.currentVerdict = "correct";
        detailFeedbackPanel.dataset.currentIssue = "";
      }
    }
  );

  $("detailFeedbackIncorrect")?.addEventListener(
    "click",
    () => {
      updateDetailFeedbackUI("incorrect");
      $("detailFeedbackStatus")?.classList.add("hidden");
    }
  );

  document
    .querySelectorAll("[data-detail-feedback-issue]")
    .forEach((button) => {
      button.addEventListener("click", () => {
        detailFeedbackIssue =
          button.dataset.detailFeedbackIssue || "";
        updateDetailFeedbackUI("incorrect");
      });
    });

  $("detailFeedbackSave")?.addEventListener(
    "click",
    async (event) => {
      const button = event.currentTarget;

      if (!detailFeedbackIssue) {
        showToast(
          lang() === "ar"
            ? "اختر سبب المشكلة أولًا."
            : "Select the main issue first.",
          "warning"
        );
        return;
      }

      busy(
        button,
        true,
        lang() === "ar"
          ? "جاري الحفظ…"
          : "Saving…"
      );

      const saved = await saveDetailFeedback({
        verdict: "incorrect",
        issueType: detailFeedbackIssue,
        comment:
          $("detailFeedbackComment")?.value || "",
      });

      busy(button, false);

      if (saved && detailFeedbackPanel) {
        detailFeedbackPanel.dataset.currentVerdict = "incorrect";
        detailFeedbackPanel.dataset.currentIssue = detailFeedbackIssue;
      }
    }
  );

  if (detailFeedbackPanel) {
    updateDetailFeedbackUI(
      detailFeedbackPanel.dataset.currentVerdict || ""
    );
  }

  // My Plants V9 — edit profile, care journal, follow-up tools
  $("editPlantForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const plantId = form.dataset.plantId;
    const button = form.querySelector('button[type="submit"]');
    if (!plantId) return;

    busy(button, true);
    const response = await fetch(`/api/v1/plants/${plantId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nickname: form.querySelector(".edit-nickname")?.value || "",
        species: form.querySelector(".edit-species")?.value || "",
        environment: form.querySelector(".edit-environment")?.value || "",
        acquired_at: form.querySelector(".edit-acquired-at")?.value || "",
        location: form.querySelector(".edit-location")?.value || "",
        notes: form.querySelector(".edit-notes")?.value || "",
      }),
    });
    const payload = await readJson(response);
    busy(button, false);

    if (!response.ok) {
      showToast(payload.error || "Could not update plant", "error");
      return;
    }

    showToast(lang() === "ar" ? "تم تحديث ملف النبتة." : "Plant profile updated.");
    setTimeout(() => location.reload(), 350);
  });

  document.querySelectorAll(".quick-followup").forEach((button) => {
    button.addEventListener("click", () => {
      const form = button.closest(".plant-reminder-form");
      const input = form?.querySelector(".reminder-date");
      const days = Number(button.dataset.days || 0);
      if (!input || !days) return;

      const date = new Date();
      date.setDate(date.getDate() + days);
      const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 16);

      input.value = local;
      form?.querySelectorAll(".quick-followup").forEach((item) => {
        item.classList.toggle("selected", item === button);
      });
    });
  });

  const careForm = $("plantCareForm");
  if (careForm) {
    const dateInput = careForm.querySelector(".care-event-at");
    if (dateInput && !dateInput.value) {
      const now = new Date();
      dateInput.value = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 16);
    }

    careForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const plantId = careForm.dataset.plantId;
      const button = careForm.querySelector('button[type="submit"]');
      if (!plantId) return;

      busy(button, true);
      const response = await fetch(`/api/v1/plants/${plantId}/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event_type: careForm.querySelector(".care-event-type")?.value || "observation",
          event_at: careForm.querySelector(".care-event-at")?.value || "",
          note: careForm.querySelector(".care-event-note")?.value || "",
        }),
      });
      const payload = await readJson(response);
      busy(button, false);

      if (!response.ok) {
        showToast(payload.error || "Could not save care event", "error");
        return;
      }

      showToast(lang() === "ar" ? "تمت إضافة الإجراء إلى سجل العناية." : "Care event added.");
      setTimeout(() => location.reload(), 350);
    });
  }

  document.querySelectorAll(".delete-care-event").forEach((button) => {
    button.addEventListener("click", async () => {
      const plantId = button.dataset.plantId;
      const eventId = button.dataset.eventId;
      if (!plantId || !eventId) return;

      const ok = confirm(
        lang() === "ar" ? "حذف هذا السجل من العناية؟" : "Delete this care-journal entry?"
      );
      if (!ok) return;

      busy(button, true);
      const response = await fetch(
        `/api/v1/plants/${plantId}/events/${eventId}`,
        { method: "DELETE" }
      );
      const payload = await readJson(response);

      if (!response.ok) {
        busy(button, false);
        showToast(payload.error || "Could not delete event", "error");
        return;
      }

      button.closest(".timeline-filter-item")?.remove();
      showToast(lang() === "ar" ? "تم حذف السجل." : "Journal entry deleted.");
    });
  });

  document.querySelectorAll("[data-timeline-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.timelineFilter || "all";
      document.querySelectorAll("[data-timeline-filter]").forEach((tab) => {
        tab.classList.toggle("active", tab === button);
      });

      document.querySelectorAll(".timeline-filter-item").forEach((item) => {
        item.style.display =
          filter === "all" || item.dataset.timelineKind === filter ? "" : "none";
      });
    });
  });

  const combinedTimeline = $("plantCombinedTimeline");
  if (combinedTimeline) {
    [...combinedTimeline.querySelectorAll(".timeline-filter-item")]
      .sort((a, b) =>
        String(b.dataset.sort || "").localeCompare(String(a.dataset.sort || ""))
      )
      .forEach((item) => combinedTimeline.appendChild(item));
  }

  // Library filter
  $("libraryFilter")?.addEventListener("input", (event) => {
    const q = event.currentTarget.value.trim().toLowerCase();
    document.querySelectorAll("[data-catalog]").forEach((card) => {
      card.style.display =
        !q || card.dataset.catalog.toLowerCase().includes(q) ? "" : "none";
    });
  });

  // Symptom Explorer — plant-aware, instant filtering
  const symptomCatalogNode = $("symptomCatalogData");
  let symptomCatalog = [];

  if (symptomCatalogNode) {
    try {
      symptomCatalog = JSON.parse(
        symptomCatalogNode.textContent || "[]"
      );
    } catch {
      symptomCatalog = [];
    }
  }

  const symptomPriority = [
    "healthy",
    "green",
    "yellowing",
    "chlorosis",
    "brown_spots",
    "spots",
    "lesions",
    "dry_edges",
    "burned_edges",
    "brown_edges",
    "necrosis",
    "powder",
    "surface_growth",
    "white_gray",
    "curling",
    "mosaic",
    "patchy_color",
    "orange",
    "rust",
    "tunnels",
    "lines",
    "leaf_damage",
    "speckling",
    "fine_damage",
    "nutrient_pattern",
  ];

  function symptomItemsForPlant() {
    const plant = $("symptomPlant")?.value || "";
    if (!plant) return symptomCatalog;
    return symptomCatalog.filter(
      (item) => item.plant === plant
    );
  }

  function selectedSymptomTags() {
    return [
      ...document.querySelectorAll(
        "#symptomChips .symptom-chip.selected"
      ),
    ].map((button) => button.dataset.tag);
  }

  function renderPlantAwareSymptoms() {
    const items = symptomItemsForPlant();
    const plant = $("symptomPlant")?.value || "";
    const chips = $("symptomChips");
    const summary = $("symptomPlantSummary");
    const count = $("symptomAvailableCount");

    const allTags = [
      ...new Set(
        items.flatMap(
          (item) => item.symptoms || []
        )
      ),
    ];

    allTags.sort((a, b) => {
      const ia = symptomPriority.indexOf(a);
      const ib = symptomPriority.indexOf(b);
      const aa = ia === -1 ? 999 : ia;
      const bb = ib === -1 ? 999 : ib;
      return aa - bb || friendlySymptom(a).localeCompare(
        friendlySymptom(b)
      );
    });

    if (chips) {
      chips.innerHTML = allTags.length
        ? allTags
            .map(
              (tag) => `
                <button
                  class="symptom-chip"
                  type="button"
                  data-tag="${esc(tag)}">
                  ${esc(friendlySymptom(tag))}
                </button>`
            )
            .join("")
        : `<span class="muted">${
            lang() === "ar"
              ? "لا توجد أعراض مسجلة لهذا الاختيار."
              : "No symptoms are registered for this selection."
          }</span>`;

      chips
        .querySelectorAll(".symptom-chip")
        .forEach((button) => {
          button.addEventListener(
            "click",
            () => {
              button.classList.toggle(
                "selected"
              );
              renderSupportedConditions();
            }
          );
        });
    }

    if (count) {
      count.textContent = plant
        ? (
            lang() === "ar"
              ? `${allTags.length} عرض متاح لهذا النبات`
              : `${allTags.length} available symptoms for this plant`
          )
        : (
            lang() === "ar"
              ? `${allTags.length} عرض متاح عبر كل النباتات`
              : `${allTags.length} symptoms across all plants`
          );
    }

    if (summary) {
      const strong = summary.querySelector(
        "strong"
      );
      const small = summary.querySelector(
        "small"
      );

      if (plant) {
        if (strong) {
          strong.textContent =
            lang() === "ar"
              ? `${plant}: ${items.length} حالات مدعومة`
              : `${plant}: ${items.length} supported conditions`;
        }
        if (small) {
          small.textContent =
            lang() === "ar"
              ? "الخيارات أدناه مأخوذة فقط من الحالات الموجودة لهذا النبات."
              : "The options below are generated only from classes supported for this plant.";
        }
      } else {
        if (strong) {
          strong.textContent =
            lang() === "ar"
              ? "كل النباتات"
              : "All plants";
        }
        if (small) {
          small.textContent =
            lang() === "ar"
              ? "اختر نباتًا لتقليل الخيارات وعرض الحالات الخاصة به مباشرة."
              : "Choose a plant to narrow the options and see its conditions immediately.";
        }
      }
    }

    renderSupportedConditions();
  }

  function renderSupportedConditions() {
    const target = $("symptomResults");
    const count = $("supportedConditionCount");
    if (!target) return;

    const selected = selectedSymptomTags();
    const items = symptomItemsForPlant()
      .map((item) => {
        const own = new Set(
          item.symptoms || []
        );
        const matched = selected.filter(
          (tag) => own.has(tag)
        );
        return {
          ...item,
          matched,
        };
      })
      .filter(
        (item) =>
          !selected.length ||
          item.matched.length > 0
      )
      .sort((a, b) => {
        if (
          b.matched.length !==
          a.matched.length
        ) {
          return (
            b.matched.length -
            a.matched.length
          );
        }
        return String(
          a.name || ""
        ).localeCompare(
          String(b.name || "")
        );
      });

    if (count) {
      count.textContent =
        lang() === "ar"
          ? `${items.length} حالة مدعومة ظاهرة الآن${
              selected.length
                ? ` · تم اختيار ${selected.length} عرض`
                : ""
            }`
          : `${items.length} supported conditions shown${
              selected.length
                ? ` · ${selected.length} symptoms selected`
                : ""
            }`;
    }

    if (!items.length) {
      target.innerHTML = `
        <div class="empty-v8">
          ${
            lang() === "ar"
              ? "لا توجد حالة مدعومة تطابق الأعراض المختارة. جرّب إزالة أحد الأعراض."
              : "No supported condition matches the selected symptoms. Try removing one symptom."
          }
        </div>`;
      return;
    }

    target.innerHTML = items
      .map((item) => {
        const tags = (
          item.matched.length
            ? item.matched
            : item.symptoms || []
        ).slice(0, 4);

        return `
          <a
            class="tool-card symptom-condition-card"
            href="/library/class/${encodeURIComponent(
              item.class_name
            )}">
            <div class="tool-card-head">
              <span class="badge ${
                String(item.status).toLowerCase() === "healthy"
                  ? "good"
                  : "warn"
              }">
                ${esc(
                  friendlyCatalogStatus(
                    item.status
                  )
                )}
              </span>
              ${
                selected.length
                  ? `<span class="badge blue">${
                      item.matched.length
                    }/${
                      selected.length
                    } ${
                      lang() === "ar"
                        ? "مطابقة"
                        : "matched"
                    }</span>`
                  : ""
              }
            </div>

            <strong>
              🌿 ${esc(
                friendlyClass(
                  item.class_name
                )
              )}
            </strong>

            <p>
              ${
                tags.length
                  ? tags
                      .map(
                        (tag) =>
                          `<span class="symptom-mini-tag">${esc(
                            friendlySymptom(
                              tag
                            )
                          )}</span>`
                      )
                      .join("")
                  : (
                      lang() === "ar"
                        ? "لا توجد أعراض وصفية مسجلة."
                        : "No descriptive symptoms registered."
                    )
              }
            </p>

            <div class="tool-card-foot">
              <small>
                ${
                  lang() === "ar"
                    ? "فتح ملف الحالة والصور المرجعية"
                    : "Open class profile and reference images"
                }
              </small>
              <span>←</span>
            </div>
          </a>`;
      })
      .join("");
  }

  $("symptomPlant")?.addEventListener(
    "change",
    renderPlantAwareSymptoms
  );

  $("clearSymptomFilters")?.addEventListener(
    "click",
    () => {
      document
        .querySelectorAll(
          "#symptomChips .symptom-chip.selected"
        )
        .forEach((button) => {
          button.classList.remove(
            "selected"
          );
        });
      renderSupportedConditions();
    }
  );

  if (symptomCatalogNode) {
    renderPlantAwareSymptoms();
    window.addEventListener(
      "plant:language",
      renderPlantAwareSymptoms
    );
  }

  // Compare
  $("swapCompare")?.addEventListener("click", () => {
    const a = $("compareA");
    const b = $("compareB");
    if (!a || !b) return;
    const temp = a.value;
    a.value = b.value;
    b.value = temp;
  });

  $("runCompare")?.addEventListener("click", async () => {
    const button = $("runCompare");
    const a = $("compareA")?.value;
    const b = $("compareB")?.value;
    if (!a || !b || a === b) {
      showToast(
        lang() === "ar" ? "اختر فئتين مختلفتين." : "Choose two different classes.",
        "warning"
      );
      return;
    }
    busy(button, true);
    const response = await fetch(
      `/api/v1/compare?a=${encodeURIComponent(a)}&b=${encodeURIComponent(b)}`
    );
    const payload = await readJson(response);
    busy(button, false);
    const target = $("compareResults");
    if (!response.ok) {
      target.innerHTML = `<div class="notice-v8 warn">${esc(payload.error)}</div>`;
      return;
    }
    const metricValue = (metrics, names) => {
      const entries = Object.entries(metrics || {});
      for (const wanted of names) {
        const found = entries.find(([key]) => key.toLowerCase().replace(/[^a-z0-9]/g, "") === wanted);
        if (found) return found[1];
      }
      return null;
    };

    const normalizeMetric = (value) => {
      if (value == null || value === "") return "—";
      const n = Number(value);
      if (!Number.isFinite(n)) return esc(value);
      return n <= 1.00001 ? `${(n * 100).toFixed(1)}%` : n.toFixed(n % 1 ? 1 : 0);
    };

    const metricsBlock = (metrics) => {
      const precision = metricValue(metrics, ["precision"]);
      const recall = metricValue(metrics, ["recall"]);
      const f1 = metricValue(metrics, ["f1", "f1score"]);
      const support = metricValue(metrics, ["support"]);
      if ([precision, recall, f1, support].every(v => v == null)) {
        return `<div class="notice-v8">${lang() === "ar" ? "لا توجد مقاييس تفصيلية متاحة لهذه الفئة." : "No detailed metrics are available for this class."}</div>`;
      }
      return `<div class="compare-metrics">
        <span><small>Precision</small><strong>${normalizeMetric(precision)}</strong></span>
        <span><small>Recall</small><strong>${normalizeMetric(recall)}</strong></span>
        <span><small>F1</small><strong>${normalizeMetric(f1)}</strong></span>
        <span><small>${lang() === "ar" ? "عينات التحقق" : "Support"}</small><strong>${normalizeMetric(support)}</strong></span>
      </div>`;
    };

    const card = (item, unique, letter) => `
      <section class="compare-card compare-friendly-card">
        <span class="badge blue">${lang() === "ar" ? `الحالة ${letter}` : `Condition ${letter}`}</span>
        <h3>🌿 ${esc(friendlyClass(item.class_name || `${item.plant}___${item.name}`))}</h3>
        <div class="compare-card-section">
          <small>${lang() === "ar" ? "علامات تميّز هذه الحالة" : "Signs more specific to this condition"}</small>
          <div class="meta-line">${(unique || []).length ? (unique || []).map(t => `<span class="badge">${esc(friendlySymptom(t))}</span>`).join("") : `<span class="muted">—</span>`}</div>
        </div>
        <div class="compare-card-section">
          <small>${lang() === "ar" ? "إرشاد عام" : "General guidance"}</small>
          <p>${esc(item.treatment || "—")}</p>
        </div>
        <div class="compare-card-section pro-soft">
          <small>${lang() === "ar" ? "أداء الموديل على هذه الفئة" : "Model performance for this class"}</small>
          ${metricsBlock(item.metrics || {})}
        </div>
      </section>`;

    target.innerHTML = `
      <section class="shared-compare-result">
        <span class="shared-icon">=</span>
        <div>
          <small>${lang() === "ar" ? "ما يتشابه بين الحالتين" : "What the two conditions share"}</small>
          <strong>${esc((payload.shared_symptoms || []).map(friendlySymptom).join(" · ") || (lang() === "ar" ? "لا توجد علامات مشتركة مسجلة" : "No shared tags recorded"))}</strong>
        </div>
      </section>
      <div class="compare-columns" style="margin-top:10px">
        ${card(payload.a, payload.unique_a, "A")}
        ${card(payload.b, payload.unique_b, "B")}
      </div>`;
  });

  // Generic model / OOD / Grad-CAM labs
  document.querySelectorAll(".run-lab").forEach((button) => {
    button.addEventListener("click", async () => {
      const shell = button.closest("[data-lab]");
      const file = shell?.querySelector(".lab-file")?.files?.[0];
      const target = shell?.querySelector(".lab-result");
      if (!file) {
        showToast(
          lang() === "ar" ? "اختر صورة أولًا." : "Choose an image first.",
          "warning"
        );
        return;
      }

      busy(button, true);
      target.innerHTML = `<div class="notice-v8">${lang() === "ar" ? "جاري تشغيل Pipeline…" : "Running pipeline…"}</div>`;
      const form = new FormData();
      form.append("file", file, file.name);
      form.append("tool", button.dataset.tool || "lab");
      form.append("with_gradcam", shell.dataset.lab === "ood" ? "0" : "1");

      const response = await fetch("/api/v1/lab/analyze", {
        method: "POST",
        body: form,
      });
      const payload = await readJson(response);
      busy(button, false);

      if (shell.dataset.lab === "ood") {
        const stopped = payload.gate || (payload.status === "accepted" ? "result" : "unknown");
        const gates = [
          ["quality", lang() === "ar" ? "جودة الصورة" : "Quality"],
          ["leaf_guard", lang() === "ar" ? "حارس الورقة" : "Leaf Guard"],
          ["disease_model", lang() === "ar" ? "نموذج الأمراض" : "Disease Model"],
          ["result", lang() === "ar" ? "النتيجة" : "Result"],
        ];
        let passed = true;
        const flow = gates.map(([key, label]) => {
          let cls = "gate";
          let text = label;
          if (passed && key === stopped && payload.status !== "accepted") {
            cls += " stop";
            text += " · STOP";
            passed = false;
          } else if (passed) {
            cls += " pass";
            text += " · PASS";
          }
          return `<span class="${cls}">${text}</span>`;
        }).join('<span class="gate-arrow">→</span>');

        target.innerHTML = `
          <div class="gate-flow">${flow}</div>
          <div class="notice-v8 ${payload.status === "accepted" ? "good" : "warn"}" style="margin-top:10px">
            <strong>${esc(payload.status || "error")}</strong> · ${esc(payload.error_code || payload.class || payload.error || "—")}
          </div>
          <div class="result-explainer">
            <strong>${payload.status === "accepted"
              ? (lang() === "ar" ? "الصورة اجتازت مسار القبول." : "The image passed the acceptance pipeline.")
              : (lang() === "ar" ? "تم إيقاف الصورة قبل إصدار تشخيص." : "The image was stopped before a diagnosis was issued.")}</strong>
            <small>${lang() === "ar" ? "استخدم تسلسل البوابات أعلاه لمعرفة أين ولماذا توقفت." : "Use the gate flow above to see where and why it stopped."}</small>
          </div>
          ${technicalDetails(payload)}`;
        return;
      }

      const accepted = payload.status === "accepted";
      const signals = [
        ["Leaf Guard", payload.leaf_guard_score],
        ["Confidence", payload.confidence_score],
        ["Plant TTA", payload.plant_tta_agreement != null ? payload.plant_tta_agreement * 100 : null],
        ["Exact TTA", payload.exact_tta_agreement != null ? payload.exact_tta_agreement * 100 : null],
        ["Feature similarity", payload.feature_similarity != null ? ((payload.feature_similarity + 1) / 2) * 100 : null],
      ];
      target.innerHTML = `
        <div class="notice-v8 ${accepted ? "good" : "warn"}">
          <strong>${esc(payload.status || "error")}</strong>
          ${payload.class ? ` · ${esc(friendlyClass(payload.class))} · ${esc(payload.confidence_score)}%` : ` · ${esc(payload.error || payload.error_code || "")}`}
        </div>
        ${signals.some(x => x[1] != null) ? `<div class="signal-list" style="margin-top:10px">${
          signals.filter(x => x[1] != null).map(([name, value]) => {
            const pct = Math.max(0, Math.min(100, Number(value)));
            return `<div class="signal-row"><span>${esc(name)}</span><div class="signal-bar"><i style="width:${pct}%"></i></div><strong>${Number(value).toFixed(1)}%</strong></div>`;
          }).join("")
        }</div>` : ""}
        ${payload.consensus ? `
          <section class="consensus-summary ${Number(payload.consensus.score || 0) >= 80 ? "good" : Number(payload.consensus.score || 0) >= 60 ? "mid" : "warn"}">
            <span class="consensus-score">${esc(payload.consensus.score)}<small>/100</small></span>
            <div>
              <small>${lang() === "ar" ? "اتفاق الأدلة" : "Evidence agreement"}</small>
              <strong>${esc(humanConsensus(payload.consensus.label))}</strong>
              <p>${esc(payload.consensus.note || "")}</p>
            </div>
          </section>` : ""}
        ${payload.gradcam_url ? `
          <div class="lab-result-grid readable-lab-grid" style="margin-top:10px">
            <figure class="lab-image">
              <figcaption>${lang() === "ar" ? "خريطة تركيز النموذج" : "Model attention map"}</figcaption>
              <img src="${esc(payload.gradcam_url)}">
            </figure>
            <div class="lab-explanation-card">
              <small>${lang() === "ar" ? "الخلاصة" : "Summary"}</small>
              <strong>${accepted
                ? `${lang() === "ar" ? "النتيجة:" : "Result:"} ${esc(friendlyClass(payload.class))}`
                : (lang() === "ar" ? "لم يصدر تشخيص" : "No diagnosis issued")}</strong>
              <p>${lang() === "ar"
                ? "الأشرطة أعلاه تقارن إشارات دعم مختلفة. لا تجمعها يدويًا كنسبة تشخيص أو شدة مرض."
                : "The bars above show different support signals. Do not manually combine them as disease probability or severity."}</p>
              ${technicalDetails(payload)}
            </div>
          </div>` : `
          <div class="lab-explanation-card" style="margin-top:10px">
            <small>${lang() === "ar" ? "الخلاصة" : "Summary"}</small>
            <strong>${accepted ? esc(friendlyClass(payload.class)) : (lang() === "ar" ? "لم يصدر تشخيص" : "No diagnosis issued")}</strong>
            ${technicalDetails(payload)}
          </div>`}`;
    });
  });

  async function pollSetup(name) {
    const startedAt = Date.now();
    const timeout = 20 * 60 * 1000;

    const timer = setInterval(async () => {
      try {
        const response = await fetch("/api/v1/lab/setup/status");
        const payload = await readJson(response);
        const status = payload[name];

        if (status?.ready) {
          clearInterval(timer);
          showToast(
            lang() === "ar"
              ? "اكتمل التجهيز وأصبحت الأداة جاهزة."
              : "Setup completed and the tool is ready."
          );
          setTimeout(() => location.reload(), 550);
          return;
        }

        if (status?.job === "failed") {
          clearInterval(timer);
          showToast(
            lang() === "ar"
              ? "تعذر إكمال التجهيز. راجع سجل النظام."
              : "Setup failed. Check the system log.",
            "error",
            5200
          );
        }

        if (Date.now() - startedAt > timeout) {
          clearInterval(timer);
        }
      } catch {}
    }, 2500);
  }

  $("setupSimilarity")?.addEventListener("click", async () => {
    const button = $("setupSimilarity");
    const progress = $("similaritySetupProgress");
    busy(button, true, lang() === "ar" ? "بدء التجهيز…" : "Starting setup…");
    const response = await fetch("/api/v1/lab/setup/similarity", { method: "POST" });
    const payload = await readJson(response);

    if (!response.ok) {
      busy(button, false);
      showToast(payload.error || "Setup failed", "error");
      return;
    }

    progress?.classList.remove("hidden");
    button.classList.add("hidden");
    showToast(payload.message || (lang() === "ar" ? "بدأ التجهيز." : "Setup started."));
    pollSetup("similarity");
  });

  $("setupCalibration")?.addEventListener("click", async () => {
    const button = $("setupCalibration");
    const progress = $("calibrationSetupProgress");
    busy(button, true, lang() === "ar" ? "بدء التجهيز…" : "Starting setup…");
    const response = await fetch("/api/v1/lab/setup/calibration", { method: "POST" });
    const payload = await readJson(response);

    if (!response.ok) {
      busy(button, false);
      showToast(payload.error || "Setup failed", "error");
      return;
    }

    progress?.classList.remove("hidden");
    button.classList.add("hidden");
    showToast(payload.message || (lang() === "ar" ? "بدأ التجهيز." : "Setup started."));
    pollSetup("calibration");
  });

  // Similarity
  const similarityButton = document.querySelector(".run-similarity");
  similarityButton?.addEventListener("click", async () => {
    const file = document.querySelector(".similarity-file")?.files?.[0];
    const target = document.querySelector(".similarity-output");
    if (!file) {
      showToast(lang() === "ar" ? "اختر صورة." : "Choose an image.", "warning");
      return;
    }
    busy(similarityButton, true);
    const form = new FormData();
    form.append("file", file, file.name);
    form.append("k", "8");
    const response = await fetch("/api/v1/lab/similarity", {
      method: "POST",
      body: form,
    });
    const payload = await readJson(response);
    busy(similarityButton, false);

    if (!response.ok) {
      target.innerHTML = `<div class="notice-v8 warn">${esc(payload.error)}</div>`;
      return;
    }
    target.innerHTML = `
      <div class="notice-v8">
        <strong>${lang() === "ar" ? "الصور المرجعية الأقرب" : "Nearest reference images"}</strong><br>
        <span>${lang() === "ar"
          ? "التشابه البصري دليل مساعد ولا يثبت التشخيص بمفرده."
          : "Visual similarity is supporting evidence and does not prove a diagnosis on its own."}</span>
      </div>
      <div class="similarity-grid" style="margin-top:10px">
      ${(payload.results || []).map((item) => `
        <article class="similarity-card">
          ${item.thumbnail_url ? `<img src="${esc(item.thumbnail_url)}" alt="">` : `<div class="plant-photo"><span>🌿</span></div>`}
          <div class="similarity-card-body">
            <small class="sim-score">${esc(item.similarity)}% ${lang() === "ar" ? "تشابه" : "similar"}</small>
            <strong>${esc(friendlyClass(item.class_name || `${item.plant}___${item.disease}`))}</strong>
            <small>${lang() === "ar" ? "صورة مرجعية من بيانات التحقق" : "Validation reference image"}</small>
          </div>
        </article>`).join("")}
      </div>`;
  });

  // Segmentation
  const segmentationButton = document.querySelector(".run-segmentation");
  segmentationButton?.addEventListener("click", async () => {
    const file = document.querySelector(".segmentation-file")?.files?.[0];
    const target = document.querySelector(".segmentation-output");
    if (!file) {
      showToast(lang() === "ar" ? "اختر صورة." : "Choose an image.", "warning");
      return;
    }
    busy(segmentationButton, true);
    const form = new FormData();
    form.append("file", file, file.name);
    const response = await fetch("/api/v1/lab/segment", {
      method: "POST",
      body: form,
    });
    const payload = await readJson(response);
    busy(segmentationButton, false);
    if (!response.ok) {
      target.innerHTML = `<div class="notice-v8 warn">${esc(payload.error)}</div>`;
      return;
    }
    target.innerHTML = `
      <div class="support-grid">
        <div class="support-item"><small>${lang() === "ar" ? "مساحة الورقة داخل الإطار" : "Leaf / frame area"}</small><strong>${esc(payload.leaf_frame_area_pct)}%</strong></div>
        <div class="support-item"><small>${lang() === "ar" ? "مساحة غير خضراء ظاهرة" : "Visible non-green area"}</small><strong>${esc(payload.visible_abnormal_area_pct)}%</strong></div>
      </div>
      <div class="notice-v8 warn" style="margin-top:9px"><strong>${lang() === "ar" ? "هذه ليست شدة المرض:" : "This is not disease severity:"}</strong> ${esc(payload.note)}</div>
      <div class="grid-3 platform-grid" style="margin-top:10px">
        <figure class="lab-image"><figcaption>${lang() === "ar" ? "قناع الورقة" : "Leaf mask"}</figcaption><img src="${esc(payload.mask_url)}"></figure>
        <figure class="lab-image"><figcaption>${lang() === "ar" ? "الورقة المعزولة" : "Isolated leaf"}</figcaption><img src="${esc(payload.isolated_url)}"></figure>
        <figure class="lab-image"><figcaption>${lang() === "ar" ? "المناطق غير الخضراء الظاهرة" : "Visible non-green overlay"}</figcaption><img src="${esc(payload.affected_url)}"></figure>
      </div>`;
  });

  // Settings
  $("settingsForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const button = form.querySelector('button[type="submit"]');
    busy(button, true);
    const data = Object.fromEntries(new FormData(form).entries());
    data.notifications = data.notifications === "1";
    const response = await fetch("/api/v1/preferences", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const payload = await readJson(response);
    busy(button, false);
    if (!response.ok) {
      showToast(payload.error || "Save failed", "error");
      return;
    }
    showToast(lang() === "ar" ? "تم حفظ الإعدادات." : "Settings saved.");
    if (payload.experience_mode && payload.experience_mode !== experienceMode()) {
      setTimeout(() => location.reload(), 350);
    }
  });

  // API Center
  $("apiHealthTest")?.addEventListener("click", async () => {
    const button = $("apiHealthTest");
    busy(button, true);
    const response = await fetch("/api/v1/health");
    const payload = await readJson(response);
    busy(button, false);
    const card = $("apiHealthOutput");
    if (card) {
      const ok = response.ok && !payload.error;
      card.className = `api-status-card ${ok ? "ok" : "bad"}`;
      card.querySelector("strong").textContent = ok
        ? (lang() === "ar" ? "الخدمة تعمل بشكل طبيعي" : "Service is healthy")
        : (lang() === "ar" ? "الخدمة تحتاج مراجعة" : "Service needs review");
    }
    if ($("apiHealthRaw")) {
      $("apiHealthRaw").textContent = JSON.stringify(payload, null, 2);
    }
  });

  // Batch analyzer
  let batchResults = [];
  $("runBatch")?.addEventListener("click", async () => {
    const files = [...($("batchFiles")?.files || [])];
    if (!files.length) {
      showToast(lang() === "ar" ? "اختر صورًا." : "Choose images.", "warning");
      return;
    }
    batchResults = [];
    $("batchList").innerHTML = "";
    $("batchSummary").innerHTML = "";
    $("batchExport").disabled = true;
    busy($("runBatch"), true, lang() === "ar" ? "جاري تحليل المجموعة…" : "Analyzing batch…");

    for (let index = 0; index < files.length; index += 1) {
      const file = files[index];
      const row = document.createElement("div");
      row.className = "batch-row";
      row.innerHTML = `<strong>${esc(file.name)}</strong><span>${index + 1}/${files.length}</span><span>${lang() === "ar" ? "جاري…" : "Running…"}</span><span>—</span>`;
      $("batchList").appendChild(row);

      const form = new FormData();
      form.append("file", file, file.name);
      form.append("tool", "batch_analyzer");
      form.append("with_gradcam", "0");
      try {
        const response = await fetch("/api/v1/lab/analyze", {
          method: "POST",
          body: form,
        });
        const payload = await readJson(response);
        const result = {
          file: file.name,
          status: payload.status || "error",
          prediction: payload.class || "",
          confidence: payload.confidence_score ?? "",
          leaf_guard: payload.leaf_guard_score ?? "",
          gate: payload.gate || "",
          error_code: payload.error_code || "",
        };
        batchResults.push(result);
        row.children[2].textContent = friendlyStatus(result.status);
        row.children[3].textContent =
          result.status === "accepted"
            ? `${result.confidence}%`
            : friendlyError(result.error_code || result.gate || "");
      } catch {
        batchResults.push({
          file: file.name,
          status: "error",
          prediction: "",
          confidence: "",
          leaf_guard: "",
          gate: "",
          error_code: "NETWORK_ERROR",
        });
        row.children[2].textContent = "error";
      }
    }

    busy($("runBatch"), false);
    const accepted = batchResults.filter(x => x.status === "accepted").length;
    const rejected = batchResults.filter(x => x.status === "rejected").length;
    $("batchSummary").innerHTML = `
      <div class="support-item"><small>${lang() === "ar" ? "الإجمالي" : "Total"}</small><strong>${batchResults.length}</strong></div>
      <div class="support-item"><small>${lang() === "ar" ? "مقبولة" : "Accepted"}</small><strong>${accepted}</strong></div>
      <div class="support-item"><small>${lang() === "ar" ? "مرفوضة" : "Rejected"}</small><strong>${rejected}</strong></div>`;
    $("batchExport").disabled = false;
  });

  $("batchExport")?.addEventListener("click", () => {
    if (!batchResults.length) return;
    const headers = ["file", "status", "prediction", "confidence", "leaf_guard", "gate", "error_code"];
    const quote = (v) => `"${String(v ?? "").replaceAll('"', '""')}"`;
    const csv = [
      headers.join(","),
      ...batchResults.map(row => headers.map(key => quote(row[key])).join(",")),
    ].join("\n");
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "plantdiseaseai_batch.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  // Performance benchmark
  $("runBenchmark")?.addEventListener("click", async () => {
    const file = document.querySelector(".benchmark-file")?.files?.[0];
    const target = $("benchmarkOutput");
    if (!file) {
      showToast(lang() === "ar" ? "اختر صورة." : "Choose an image.", "warning");
      return;
    }
    const button = $("runBenchmark");
    busy(button, true, lang() === "ar" ? "جاري القياس…" : "Benchmarking…");
    const form = new FormData();
    form.append("file", file, file.name);
    form.append("iterations", $("benchmarkIterations")?.value || "3");
    const response = await fetch("/api/v1/lab/benchmark", {
      method: "POST",
      body: form,
    });
    const payload = await readJson(response);
    busy(button, false);
    if (!response.ok || payload.error) {
      target.innerHTML = `<div class="notice-v8 warn">${esc(payload.error || payload.gate || "Benchmark failed")}</div>`;
      return;
    }
    const total =
      Number(payload.quality_ms || 0) +
      Number(payload.leaf_guard?.mean_ms || 0) +
      Number(payload.classifier?.mean_ms || 0) +
      Number(payload.gradcam_ms || 0);

    target.innerHTML = `
      <div class="support-grid">
        <div class="support-item"><small>${lang() === "ar" ? "فحص جودة الصورة" : "Quality check"}</small><strong>${esc(payload.quality_ms)} ms</strong></div>
        <div class="support-item"><small>${lang() === "ar" ? "حارس الورقة" : "Leaf Guard mean"}</small><strong>${esc(payload.leaf_guard?.mean_ms)} ms</strong></div>
        <div class="support-item"><small>${lang() === "ar" ? "مصنف الأمراض" : "Classifier mean"}</small><strong>${esc(payload.classifier?.mean_ms)} ms</strong></div>
        <div class="support-item"><small>Grad-CAM</small><strong>${payload.gradcam_ms == null ? "—" : `${esc(payload.gradcam_ms)} ms`}</strong></div>
      </div>
      <section class="benchmark-summary-card">
        <div><small>${lang() === "ar" ? "زمن تقريبي لمراحل القياس" : "Approx. measured pipeline time"}</small><strong>${total.toFixed(1)} ms</strong></div>
        <p>${lang() === "ar"
          ? "القياس محلي ويتغير حسب الجهاز والتحميل ومرحلة الإحماء. لا يعكس دقة التشخيص."
          : "Local timing varies with hardware, load, and warm-up. It does not measure diagnostic accuracy."}</p>
      </section>`;
  });

  document.querySelectorAll(".run-dataset-image").forEach((button) => {
    button.addEventListener("click", async () => {
      const card = button.closest(".dataset-image-card");
      const target = card.querySelector(".dataset-run-result");
      busy(button, true);
      const response = await fetch("/api/v1/dataset/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          split: card.dataset.split,
          class_name: card.dataset.class,
          filename: card.dataset.file,
        }),
      });
      const payload = await readJson(response);
      busy(button, false);
      target.innerHTML = `
        <div class="notice-v8 ${payload.correct ? "good" : "warn"}" style="margin-top:7px">
          <strong>${payload.correct
            ? (lang() === "ar" ? "✓ مطابق للفئة المرجعية" : "✓ Matches reference class")
            : (lang() === "ar" ? "تحتاج مراجعة" : "Review")}</strong><br>
          ${esc(payload.prediction ? friendlyClass(payload.prediction) : (payload.error || friendlyStatus(payload.status)))}<br>
          ${payload.confidence_score != null ? `${lang() === "ar" ? "درجة النموذج:" : "Model score:"} ${esc(payload.confidence_score)}%` : ""}
        </div>`;
    });
  });

  // Smart camera
  let cameraStream = null;
  $("startCamera")?.addEventListener("click", async () => {
    try {
      cameraStream?.getTracks().forEach(track => track.stop());
      cameraStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });
      $("cameraVideo").srcObject = cameraStream;
      $("cameraStatus").textContent =
        lang() === "ar" ? "الكاميرا جاهزة — قرّب ورقة واحدة" : "Camera ready — frame one leaf";
      $("captureCamera").disabled = false;
    } catch {
      showToast(
        lang() === "ar" ? "تعذر تشغيل الكاميرا أو لم يتم منح الإذن." : "Camera unavailable or permission denied.",
        "error"
      );
    }
  });

  function captureVisibleCameraFrame(video, canvas) {
    const videoWidth = video.videoWidth;
    const videoHeight = video.videoHeight;

    const displayWidth = Math.max(
      1,
      video.clientWidth || videoWidth
    );
    const displayHeight = Math.max(
      1,
      video.clientHeight || videoHeight
    );

    const sourceAspect =
      videoWidth / videoHeight;
    const displayAspect =
      displayWidth / displayHeight;

    let sx = 0;
    let sy = 0;
    let sw = videoWidth;
    let sh = videoHeight;

    // Match CSS object-fit: cover so the saved frame is the same
    // region the user positioned inside the green guide.
    if (sourceAspect > displayAspect) {
      sw = videoHeight * displayAspect;
      sx = (videoWidth - sw) / 2;
    } else if (sourceAspect < displayAspect) {
      sh = videoWidth / displayAspect;
      sy = (videoHeight - sh) / 2;
    }

    const maxWidth = 1280;
    const outputWidth = Math.min(
      maxWidth,
      Math.round(sw)
    );
    const outputHeight = Math.max(
      1,
      Math.round(
        outputWidth / displayAspect
      )
    );

    canvas.width = outputWidth;
    canvas.height = outputHeight;

    canvas
      .getContext("2d", {
        alpha: false,
      })
      .drawImage(
        video,
        sx,
        sy,
        sw,
        sh,
        0,
        0,
        outputWidth,
        outputHeight
      );
  }

  $("captureCamera")?.addEventListener("click", async () => {
    const video = $("cameraVideo");
    const canvas = $("cameraCanvas");

    if (!video?.videoWidth) {
      showToast(
        lang() === "ar"
          ? "شغّل الكاميرا أولًا."
          : "Start the camera first.",
        "error"
      );
      return;
    }

    captureVisibleCameraFrame(
      video,
      canvas
    );

    busy(
      $("captureCamera"),
      true,
      lang() === "ar"
        ? "جاري فحص الإطار…"
        : "Checking frame…"
    );

    const blob = await new Promise((resolve) =>
      canvas.toBlob(
        resolve,
        "image/jpeg",
        0.94
      )
    );

    const form = new FormData();
    form.append(
      "file",
      blob,
      `smart-camera-${Date.now()}.jpg`
    );
    form.append(
      "source",
      "smart_camera"
    );

    const params = new URLSearchParams(
      window.location.search
    );
    const plantId = params.get(
      "plant_id"
    );
    if (plantId) {
      form.append(
        "plant_id",
        plantId
      );
    }

    const response = await fetch(
      "/predict",
      {
        method: "POST",
        body: form,
      }
    );
    const payload = await readJson(
      response
    );

    busy(
      $("captureCamera"),
      false
    );

    const target = $("cameraResult");
    if (!target) return;

    if (!response.ok) {
      const leafScore =
        payload.leaf_guard_score != null
          ? Number(
              payload.leaf_guard_score
            )
          : null;

      const scoreCard =
        leafScore != null
          ? `
            <div class="camera-reject-score">
              <small>${
                lang() === "ar"
                  ? "تعرّف النظام على الورقة"
                  : "Leaf recognition"
              }</small>
              <strong>${leafScore.toFixed(1)}%</strong>
              <div class="camera-score-track">
                <i style="width:${Math.max(
                  0,
                  Math.min(
                    100,
                    leafScore
                  )
                )}%"></i>
              </div>
            </div>`
          : "";

      const guidance =
        payload.camera_guidance?.[
          lang()
        ] || [];

      target.innerHTML = `
        <div class="notice-v8 warn camera-reject-card">
          <strong>${
            lang() === "ar"
              ? "الصورة تحتاج إعادة التقاط"
              : "Please retake the image"
          }</strong>
          <p>${esc(
            payload.error ||
            (
              lang() === "ar"
                ? "لم تكن الصورة مناسبة للفحص."
                : "The image was not suitable for diagnosis."
            )
          )}</p>
          ${scoreCard}
          ${
            guidance.length
              ? `<ul>${guidance
                  .map(
                    (item) =>
                      `<li>${esc(
                        item
                      )}</li>`
                  )
                  .join("")}</ul>`
              : ""
          }
        </div>`;

      return;
    }

    const cropName =
      payload.camera_preprocess
        ?.selected || "";

    target.innerHTML = `
      <div class="notice-v8 good">
        <strong>${esc(
          friendlyClass(
            payload.class
          )
        )}</strong><br>
        ${
          lang() === "ar"
            ? "درجة النموذج"
            : "Model score"
        }: ${esc(
          payload.model_confidence
        )}
        · ${
          lang() === "ar"
            ? "حارس الورقة"
            : "Leaf Guard"
        } ${esc(
          payload.leaf_guard_score
        )}%
      </div>
      ${
        cropName &&
        cropName !== "full_frame"
          ? `<div class="notice-v8" style="margin-top:7px">${
              lang() === "ar"
                ? "✓ تم تحسين الإطار تلقائيًا قبل التشخيص."
                : "✓ The frame was automatically optimized before diagnosis."
            }</div>`
          : ""
      }
      <a
        class="btn btn-primary btn-sm"
        style="margin-top:8px"
        href="${esc(
          payload.detail_url ||
          `/diagnosis/${payload.diagnosis_id}`
        )}">
        ${
          lang() === "ar"
            ? "فتح تفاصيل التشخيص"
            : "Open diagnosis details"
        }
      </a>`;
  });

  window.addEventListener("beforeunload", () => {
    cameraStream?.getTracks().forEach(track => track.stop());
  });
})();
