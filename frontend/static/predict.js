(() => {
  const $ = (id) => document.getElementById(id);

  const form = $("uploadForm");
  const input = $("fileInput");
  const zone = $("dropZone");
  const previewWrap = $("imagePreviewContainer");
  const preview = $("imagePreview");
  const fileName = $("fileNameDisplay");
  const fileMeta = $("fileMeta");
  const submit = $("submitBtn");
  const loading = $("loading");
  const progress = $("analysisProgress");
  const loadingText = $("loadingText");
  const reject = $("rejectionContainer");
  const rejectMsg = $("rejectionMessage");
  const result = $("resultContainer");

  let selectedFile = null;
  let previewUrl = null;
  let loadingTimer = null;
  let lastResult = null;
  let lastDiagnosisId = null;
  let selectedFeedbackIssue = null;
  let currentWeatherContext = null;

  const allowed = ["image/jpeg", "image/png", "image/webp", "image/bmp"];

  async function loadPlantOptions() {
    const select = $("diagnosisPlantSelect");
    if (!select) return;
    try {
      const response = await fetch("/api/v1/plants");
      if (!response.ok) return;
      const plants = await response.json();
      const requested = new URLSearchParams(location.search).get("plant_id") || "";
      plants.forEach((plant) => {
        const option = document.createElement("option");
        option.value = plant.id;
        option.textContent = `${plant.nickname} — ${plant.species}`;
        if (String(plant.id) === String(requested)) option.selected = true;
        select.appendChild(option);
      });
    } catch {}
  }

  loadPlantOptions();

  function lang() {
    return window.getPlantLang?.() || "ar";
  }

  function fmtBytes(bytes) {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
  }

  function parseDiagnosis(value) {
    const raw = String(value || "").trim();

    if (!raw) return { plant: "—", condition: "—" };

    const cleaned = raw
      .replace(/^نبتة\s+/u, "")
      .replace(/^نبات\s+/u, "")
      .replace(/^Plant\s+/i, "")
      .trim();

    if (cleaned.includes("___")) {
      const parts = cleaned.split("___");
      return {
        plant: parts[0].replaceAll("_", " ").trim() || "—",
        condition: parts.slice(1).join(" ").replaceAll("_", " ").trim() || "—",
      };
    }

    const parts = cleaned.split(/\s*[-–—]\s*/);

    if (parts.length >= 2) {
      return {
        plant: parts[0].trim() || "—",
        condition: parts.slice(1).join(" - ").trim() || "—",
      };
    }

    return {
      plant: cleaned,
      condition: lang() === "ar" ? "النتيجة المسجلة" : "Recorded result",
    };
  }

  function percentValue(value) {
    const parsed = parseFloat(String(value || "0").replace("%", ""));
    return Number.isFinite(parsed)
      ? Math.max(0, Math.min(100, parsed))
      : 0;
  }

  function reliability(value) {
    const score = percentValue(value);

    if (score >= 90) {
      return {
        label: lang() === "ar" ? "موثوقية عالية جدًا" : "Very high reliability",
        className: "very-high",
      };
    }

    if (score >= 80) {
      return {
        label: lang() === "ar" ? "موثوقية عالية" : "High reliability",
        className: "high",
      };
    }

    if (score >= 65) {
      return {
        label: lang() === "ar" ? "موثوقية متوسطة" : "Medium reliability",
        className: "medium",
      };
    }

    return {
      label: lang() === "ar" ? "تحتاج مراجعة" : "Needs review",
      className: "review",
    };
  }

  function nutrientClass(name) {
    return /Deficiency|نقص|Nitrogen|Phosphorus|Potassium|Magnesium|Manganese|Calcium|Iron|Boron/i.test(
      name || ""
    );
  }

  function resetFeedbackUI() {
    selectedFeedbackIssue = null;

    $("feedbackPanel")?.classList.add("hidden");
    $("feedbackDetails")?.classList.add("hidden");
    $("feedbackSuccess")?.classList.add("hidden");
    $("feedbackCorrectBtn")?.classList.remove("selected");
    $("feedbackIncorrectBtn")?.classList.remove("selected");

    document.querySelectorAll(".feedback-reason").forEach((button) => {
      button.classList.remove("selected");
    });

    if ($("feedbackComment")) {
      $("feedbackComment").value = "";
    }

    if ($("saveFeedbackBtn")) {
      $("saveFeedbackBtn").disabled = true;
    }
  }

  function choose(file) {
    if (!file) return;

    if (!allowed.includes(file.type)) {
      showToast(
        lang() === "ar" ? "صيغة الصورة غير مدعومة." : "Unsupported image format.",
        "error"
      );
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      showToast(
        lang() === "ar" ? "حجم الصورة أكبر من 10MB." : "Image is larger than 10MB.",
        "error"
      );
      return;
    }

    selectedFile = file;

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = URL.createObjectURL(file);

    preview.src = previewUrl;
    fileName.textContent = file.name || "pasted-image.png";
    fileMeta.textContent = fmtBytes(file.size);

    zone.classList.add("hidden");
    previewWrap.classList.remove("hidden");
    submit.disabled = false;
    reject.classList.add("hidden");
    result.classList.add("hidden");
    resetFeedbackUI();
  }

  function reset() {
    selectedFile = null;
    lastResult = null;
    lastDiagnosisId = null;
    currentWeatherContext = null;

    resetFeedbackUI();

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = null;

    input.value = "";
    preview.removeAttribute("src");
    previewWrap.classList.add("hidden");
    zone.classList.remove("hidden");
    submit.disabled = true;
    loading.classList.add("hidden");
    reject.classList.add("hidden");
    result.classList.add("hidden");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  zone?.addEventListener("click", () => input.click());

  zone?.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      input.click();
    }
  });

  input?.addEventListener("change", () => choose(input.files[0]));

  ["dragenter", "dragover"].forEach((eventName) =>
    zone?.addEventListener(eventName, (event) => {
      event.preventDefault();
      zone.classList.add("dragover");
    })
  );

  ["dragleave", "drop"].forEach((eventName) =>
    zone?.addEventListener(eventName, (event) => {
      event.preventDefault();
      zone.classList.remove("dragover");
    })
  );

  zone?.addEventListener("drop", (event) =>
    choose(event.dataTransfer.files[0])
  );

  document.addEventListener("paste", (event) => {
    for (const item of event.clipboardData?.items || []) {
      if (item.type.startsWith("image/")) {
        choose(item.getAsFile());
        break;
      }
    }
  });

  $("replaceImage")?.addEventListener("click", () => input.click());
  $("removeImage")?.addEventListener("click", reset);
  $("tryAgainBtn")?.addEventListener("click", reset);
  $("newScanBtn")?.addEventListener("click", reset);

  function startLoading() {
    loading.classList.remove("hidden");
    reject.classList.add("hidden");
    result.classList.add("hidden");
    resetFeedbackUI();
    submit.disabled = true;

    const steps =
      lang() === "ar"
        ? [
            "فحص جودة الصورة",
            "تشغيل Leaf Guard",
            "تحليل نموذج الأمراض",
            "تجهيز التفسير البصري",
          ]
        : [
            "Checking image quality",
            "Running Leaf Guard",
            "Analyzing disease model",
            "Preparing visual explanation",
          ];

    let index = 0;

    progress.style.width = "14%";
    loadingText.textContent = steps[0];

    clearInterval(loadingTimer);

    loadingTimer = setInterval(() => {
      index = Math.min(index + 1, steps.length - 1);
      loadingText.textContent = steps[index];
      progress.style.width = `${24 + index * 23}%`;
    }, 900);
  }

  function stopLoading() {
    clearInterval(loadingTimer);
    progress.style.width = "100%";
    setTimeout(() => loading.classList.add("hidden"), 180);
  }

  function showRejection(data) {
    const ar = lang() === "ar";
    let message = data.error || "";

    if (data.error_code === "NOT_A_LEAF_CLOSEUP") {
      message = ar
        ? "الصورة لا تبدو كلقطة قريبة وواضحة لورقة نبات مناسبة للتشخيص."
        : "The image does not look like a clear close-up leaf suitable for diagnosis.";
    }

    if (data.error_code === "OUT_OF_SCOPE_OR_UNCERTAIN") {
      message = ar
        ? "الصورة غير مدعومة بما يكفي أو أن إشارات النموذج غير واثقة لإصدار تشخيص."
        : "The image is not sufficiently supported or the model signals are too uncertain to issue a diagnosis.";
    }

    rejectMsg.textContent = message;
    reject.classList.remove("hidden");

    showToast(message, "warning", 4800);

    reject.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  function render(data) {
    lastResult = data;
    lastDiagnosisId = data.diagnosis_id ?? null;

    resetFeedbackUI();

    const parsed = parseDiagnosis(data.class);
    const confidence = data.model_confidence || data.confidence || "—";
    const quality = reliability(confidence);

    $("resPlant").textContent = parsed.plant;
    $("resClass").textContent = parsed.condition;
    $("resConfidence").textContent =
      confidence === "—"
        ? "—"
        : `${lang() === "ar" ? "درجة النموذج" : "Model score"} ${confidence}`;

    const rel = $("resReliability");
    rel.textContent = quality.label;
    rel.className = `reliability-text ${quality.className}`;

    $("resSeverity").textContent = data.severity || "—";
    $("resRecoverability").textContent = data.recoverability || "—";
    $("leafGuardScore").textContent =
      data.leaf_guard_score != null
        ? `${data.leaf_guard_score}%`
        : "—";

    const second = parseDiagnosis(data.second_prediction);

    $("secondPrediction").textContent =
      second.plant !== "—"
        ? `${second.plant} — ${second.condition}`
        : data.second_prediction || "—";

    $("secondConfidence").textContent =
      data.second_confidence || "";

    $("resTreatment").textContent =
      data.treatment || "—";

    const badge = $("badgeStatus");

    if (data.is_healthy === true) {
      badge.className = "status-pill success";
      badge.innerHTML = `<span class="live-dot"></span>${
        lang() === "ar"
          ? "تصنيف سليم"
          : "Healthy classification"
      }`;
    } else {
      badge.className = "status-pill warning";
      badge.textContent =
        lang() === "ar"
          ? "مرض / حالة محتملة"
          : "Possible disease / condition";
    }

    $("nutrientNotice").classList.toggle(
      "hidden",
      !nutrientClass(data.class)
    );

    const map = $("mapLink");

    if (data.map_url) {
      map.href = `https://www.google.com/maps/search/${encodeURIComponent(
        data.map_url
      )}`;
      map.classList.remove("hidden");
    } else {
      map.classList.add("hidden");
    }

    const gradcamSection = $("gradcamSection");

    if (data.gradcam_url) {
      $("gradcamImage").src = `${data.gradcam_url}?v=${Date.now()}`;
      $("gradcamOriginal").src = preview.src;
      $("gradcamLayer").textContent =
        data.gradcam_layer
          ? `Layer: ${data.gradcam_layer}`
          : "";
      $("gradcamNote").textContent =
        data.explainability_note || "";
      gradcamSection.classList.remove("hidden");
    } else {
      gradcamSection.classList.add("hidden");
    }

    $("reportDate").textContent =
      new Date().toLocaleString(
        lang() === "ar" ? "ar-SA" : "en-GB"
      );

    result.classList.remove("hidden");

    if (lastDiagnosisId) {
      $("feedbackPanel")?.classList.remove("hidden");
      const detailLink = $("openDiagnosisDetail");
      if (detailLink) {
        detailLink.href = data.detail_url || `/diagnosis/${lastDiagnosisId}`;
        detailLink.classList.remove("hidden");
      }
    }

    submit.disabled = false;

    result.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    showToast(
      lang() === "ar"
        ? "اكتمل التحليل بنجاح."
        : "Analysis completed successfully."
    );
  }

  form?.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!selectedFile) return;

    startLoading();

    const data = new FormData();
    data.append(
      "file",
      selectedFile,
      selectedFile.name || "leaf-image.png"
    );
    const selectedPlant = $("diagnosisPlantSelect")?.value || "";
    if (selectedPlant) {
      data.append("plant_id", selectedPlant);
    }
    if (currentWeatherContext) {
      data.append(
        "weather_json",
        JSON.stringify(currentWeatherContext)
      );
    }

    try {
      const response = await fetch(
        "/predict",
        {
          method: "POST",
          body: data,
        }
      );

      let payload;

      try {
        payload = await response.json();
      } catch {
        throw new Error("Invalid server response");
      }

      stopLoading();

      if (!response.ok || payload.error) {
        submit.disabled = false;
        showRejection(payload);
        return;
      }

      render(payload);
    } catch {
      stopLoading();
      submit.disabled = false;

      showToast(
        lang() === "ar"
          ? "تعذر الاتصال بالخادم. حاول مرة أخرى."
          : "Could not connect to the server. Please try again.",
        "error"
      );
    }
  });

  async function submitFeedback({
    verdict,
    issueType = null,
    comment = "",
  }) {
    if (!lastDiagnosisId) {
      showToast(
        lang() === "ar"
          ? "تعذر ربط التقييم برقم التشخيص."
          : "Could not link feedback to the diagnosis.",
        "error"
      );
      return false;
    }

    try {
      const response = await fetch(
        "/api/v1/feedback",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            diagnosis_id: lastDiagnosisId,
            verdict,
            issue_type: issueType,
            comment,
          }),
        }
      );

      const payload = await response.json();

      if (!response.ok || payload.error) {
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

      $("feedbackDetails")?.classList.add("hidden");
      $("feedbackSuccess")?.classList.remove("hidden");

      showToast(
        lang() === "ar"
          ? "تم حفظ تقييمك."
          : "Feedback saved."
      );

      return true;
    } catch {
      showToast(
        lang() === "ar"
          ? "تعذر الاتصال بالخادم لحفظ التقييم."
          : "Could not connect to save feedback.",
        "error"
      );

      return false;
    }
  }

  $("feedbackCorrectBtn")?.addEventListener(
    "click",
    async () => {
      $("feedbackCorrectBtn")?.classList.add("selected");
      $("feedbackIncorrectBtn")?.classList.remove("selected");
      $("feedbackDetails")?.classList.add("hidden");

      await submitFeedback({
        verdict: "correct",
      });
    }
  );

  $("feedbackIncorrectBtn")?.addEventListener(
    "click",
    () => {
      $("feedbackIncorrectBtn")?.classList.add("selected");
      $("feedbackCorrectBtn")?.classList.remove("selected");
      $("feedbackSuccess")?.classList.add("hidden");
      $("feedbackDetails")?.classList.remove("hidden");
    }
  );

  document
    .querySelectorAll(".feedback-reason")
    .forEach((button) => {
      button.addEventListener(
        "click",
        () => {
          selectedFeedbackIssue =
            button.dataset.issue || null;

          document
            .querySelectorAll(".feedback-reason")
            .forEach((item) => {
              item.classList.toggle(
                "selected",
                item === button
              );
            });

          $("saveFeedbackBtn").disabled =
            !selectedFeedbackIssue;
        }
      );
    });

  $("saveFeedbackBtn")?.addEventListener(
    "click",
    async () => {
      if (!selectedFeedbackIssue) {
        showToast(
          lang() === "ar"
            ? "اختر سبب عدم صحة النتيجة."
            : "Choose why the result was incorrect.",
          "warning"
        );
        return;
      }

      const button = $("saveFeedbackBtn");
      const originalText = button.textContent;

      button.disabled = true;
      button.textContent =
        lang() === "ar"
          ? "جاري الحفظ…"
          : "Saving…";

      const saved = await submitFeedback({
        verdict: "incorrect",
        issueType: selectedFeedbackIssue,
        comment: $("feedbackComment")?.value || "",
      });

      if (!saved) {
        button.disabled = false;
        button.textContent = originalText;
      }
    }
  );

  const cleanText = (value) =>
    String(value || "—").replace(/[<>]/g, "");

  function openPrintableReport() {
    if (!lastResult) return;

    const ar = lang() === "ar";
    const parsed = parseDiagnosis(lastResult.class);
    const confidence =
      lastResult.model_confidence ||
      lastResult.confidence ||
      "—";
    const quality = reliability(confidence);

    const originalSrc =
      $("gradcamOriginal")?.src ||
      preview?.src ||
      "";

    const gradcamSrc =
      $("gradcamImage")?.src ||
      "";

    const date =
      $("reportDate")?.textContent ||
      new Date().toLocaleString();

    const reportWindow = window.open(
      "",
      "_blank",
      "width=900,height=1000"
    );

    if (!reportWindow) {
      showToast(
        ar
          ? "المتصفح منع نافذة التقرير. اسمح بالنوافذ المنبثقة ثم حاول مرة أخرى."
          : "The browser blocked the report window. Allow pop-ups and try again.",
        "error",
        5200
      );
      return;
    }

    reportWindow.document.open();

    reportWindow.document.write(`<!DOCTYPE html>
<html lang="${ar ? "ar" : "en"}" dir="${ar ? "rtl" : "ltr"}">
<head>
<meta charset="UTF-8">
<title>PlantDiseaseAI Report</title>
<style>
@page{size:A4;margin:12mm}
*{box-sizing:border-box}
body{font-family:Arial,Tahoma,sans-serif;color:#122019;margin:0;background:#fff;line-height:1.6}
.header{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #d9e8e0;padding-bottom:14px;margin-bottom:18px}
.brand{font-weight:800;font-size:19px;color:#0f6b4d}
.meta,.label,.score,.note{color:#65756d;font-size:11px}
.summary{display:grid;grid-template-columns:1fr 180px;gap:18px;margin-bottom:14px}
.card{border:1px solid #d9e8e0;border-radius:12px;padding:14px}
h1{margin:4px 0 12px;font-size:23px}
h2{margin:3px 0;font-size:17px}
.reliability{color:#0f6b4d;font-weight:800;font-size:16px}
.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:12px 0}
.treatment{white-space:pre-line;font-size:12px}
.images{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
.images img{width:100%;max-height:270px;object-fit:contain;border:1px solid #d9e8e0;border-radius:10px}
.images h3{font-size:11px;margin:0 0 5px;color:#65756d}
.note{margin-top:14px;border-top:1px solid #d9e8e0;padding-top:10px}
@media print{.print-hint{display:none}}
</style>
</head>
<body>
<div class="print-hint" style="background:#eef8f3;border:1px solid #cfe9dc;padding:10px 12px;border-radius:10px;margin-bottom:14px;font-size:12px">
${ar ? "اختر «حفظ كملف PDF / Save as PDF» من نافذة الطباعة." : "Choose “Save as PDF” in the print dialog."}
</div>
<div class="header">
  <div>
    <div class="brand">PlantDiseaseAI</div>
    <div class="meta">${ar ? "تقرير دعم قرار زراعي" : "Agricultural decision-support report"}</div>
  </div>
  <div class="meta">${cleanText(date)}</div>
</div>
<div class="summary">
  <div class="card">
    <div class="label">${ar ? "النبتة" : "Plant"}</div>
    <h1>${cleanText(parsed.plant)}</h1>
    <div class="label">${ar ? "التشخيص الأكثر احتمالًا" : "Most likely diagnosis"}</div>
    <h2>${cleanText(parsed.condition)}</h2>
  </div>
  <div class="card">
    <div class="label">${ar ? "موثوقية النتيجة" : "Result reliability"}</div>
    <div class="reliability">${cleanText(quality.label)}</div>
    <div class="score">${ar ? "درجة النموذج" : "Model score"}: ${cleanText(confidence)}</div>
    <div class="score">${ar ? "الثقة لا تعني شدة المرض" : "Confidence is not disease severity"}</div>
  </div>
</div>
<div class="grid">
  <div class="card"><div class="label">${ar ? "وصف الحالة" : "Condition description"}</div><strong>${cleanText(lastResult.severity || "—")}</strong></div>
  <div class="card"><div class="label">${ar ? "المتابعة والعلاج" : "Follow-up & treatment"}</div><strong>${cleanText(lastResult.recoverability || "—")}</strong></div>
  <div class="card"><div class="label">Leaf Guard</div><strong>${cleanText(lastResult.leaf_guard_score != null ? `${lastResult.leaf_guard_score}%` : "—")}</strong></div>
  <div class="card"><div class="label">${ar ? "الاحتمال البديل" : "Alternative prediction"}</div><strong>${cleanText(lastResult.second_prediction || "—")}</strong></div>
</div>
<div class="card">
  <div class="label">${ar ? "إرشادات علاجية عامة" : "General treatment guidance"}</div>
  <div class="treatment">${cleanText(lastResult.treatment || "—")}</div>
</div>
${gradcamSrc ? `
<div class="images">
  <div><h3>${ar ? "الصورة الأصلية" : "Original image"}</h3><img src="${originalSrc}"></div>
  <div><h3>${ar ? "خريطة Grad-CAM" : "Grad-CAM map"}</h3><img src="${gradcamSrc}"></div>
</div>` : ""}
<div class="note">
${ar
  ? "النتيجة محصورة في الفئات المدعومة، وGrad-CAM تفسير تقريبي وليس إثباتًا سببيًا أو تشخيصًا مختبريًا."
  : "The result is limited to supported classes, and Grad-CAM is an approximate explanation, not causal proof or a laboratory diagnosis."}
</div>
</body>
</html>`);

    reportWindow.document.close();

    showToast(
      ar
        ? "تم فتح التقرير. اختر «حفظ كملف PDF» من نافذة الطباعة."
        : "Report opened. Choose “Save as PDF” in the print dialog.",
      "success",
      5200
    );

    reportWindow.addEventListener(
      "load",
      () =>
        setTimeout(() => {
          reportWindow.focus();
          reportWindow.print();
        }, 450),
      { once: true }
    );
  }

  $("downloadPdfBtn")?.addEventListener(
    "click",
    openPrintableReport
  );

  $("weatherBtn")?.addEventListener(
    "click",
    () => {
      const ar = lang() === "ar";

      if (!navigator.geolocation) {
        showToast(
          ar
            ? "المتصفح لا يدعم تحديد الموقع."
            : "Geolocation is not supported.",
          "error"
        );
        return;
      }

      $("weatherTitle").textContent =
        ar
          ? "جاري تحديد الموقع…"
          : "Locating…";

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const {
            latitude: lat,
            longitude: lon,
          } = position.coords;

          try {
            const [weather, geo] =
              await Promise.all([
                fetch(
                  `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m`
                ).then((response) => response.json()),

                fetch(
                  `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&accept-language=${ar ? "ar" : "en"}`
                ).then((response) => response.json()),
              ]);

            const current =
              weather.current || {};

            const temp =
              current.temperature_2m;

            const humidity =
              current.relative_humidity_2m;

            const place =
              geo.address?.city ||
              geo.address?.town ||
              geo.address?.village ||
              geo.address?.state ||
              (
                ar
                  ? "الموقع الحالي"
                  : "Current location"
              );

            currentWeatherContext = {
              place,
              latitude: lat,
              longitude: lon,
              temperature_c: temp,
              relative_humidity_pct: humidity,
              captured_at: new Date().toISOString(),
              note: "Context only; does not change the image diagnosis."
            };

            $("weatherTitle").textContent =
              place;

            $("weatherDetails").textContent =
              `${temp ?? "—"}°C · ${humidity ?? "—"}% ${ar ? "رطوبة" : "humidity"} · ${ar ? "سياق فقط" : "context only"}`;

            const chip =
              $("riskIndicator");

            let level = "low";
            let text =
              ar
                ? "سياق منخفض"
                : "Low context";

            if (
              (humidity ?? 0) >= 80 &&
              (temp ?? 0) >= 18 &&
              (temp ?? 0) <= 28
            ) {
              level = "high";
              text =
                ar
                  ? "رطوبة ملائمة للفطريات"
                  : "Fungus-favorable humidity";
            } else if (
              (humidity ?? 0) >= 65
            ) {
              level = "medium";
              text =
                ar
                  ? "رطوبة متوسطة"
                  : "Moderate humidity";
            }

            chip.className =
              `risk-chip ${level}`;

            chip.textContent =
              text;
          } catch {
            showToast(
              ar
                ? "تعذر جلب بيانات الطقس."
                : "Could not fetch weather data.",
              "error"
            );
          }
        },
        () =>
          showToast(
            ar
              ? "لم يتم منح إذن الموقع."
              : "Location permission was not granted.",
            "warning"
          )
      );
    }
  );
})();
