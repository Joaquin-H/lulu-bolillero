const STORAGE_KEY = "bolillero_tif_ideas_v1";

const BOLILLERO_DATA = {
  poblacion: {
    label: "Población / grupo objetivo",
    mandatory: ["Niños", "Adolescentes", "Jóvenes adultos", "Adultos", "Adultos mayores"],
    optional: [
      "Estudiantes",
      "Universitarios",
      "Docentes",
      "Padres",
      "Cuidadores",
      "Parejas",
      "Profesionales de la salud",
      "Deportistas",
      "Trabajadores"
    ]
  },
  contexto: {
    label: "Contexto / ámbito",
    mandatory: ["Escuela", "Universidad", "Clínica", "Hogar", "Trabajo", "Comunidad"],
    optional: [
      "Consultorio",
      "Atención primaria",
      "Salud pública",
      "Deporte",
      "Empresa",
      "Hospital",
      "Teleconsulta"
    ]
  },
  tema: {
    label: "Tema / problemática",
    mandatory: [
      "Ansiedad",
      "Depresión",
      "Estrés",
      "Evitación experiencial",
      "Regulación emocional",
      "Burnout",
      "Procrastinación"
    ],
    optional: [
      "Soledad",
      "Aislamiento social",
      "Conflictos interpersonales",
      "Dolor crónico",
      "Insomnio",
      "Adherencia a tratamientos",
      "Consumo problemático",
      "Problemas de conducta",
      "Agresión",
      "Rumiación",
      "Autoexigencia",
      "Estrés académico"
    ]
  },
  proceso: {
    label: "Proceso conductual-contextual",
    mandatory: [
      "Aceptación",
      "Defusión cognitiva",
      "Contacto con el presente",
      "Yo-como-contexto",
      "Valores",
      "Acción comprometida",
      "Flexibilidad psicológica",
      "Análisis funcional"
    ],
    optional: [
      "Inflexibilidad psicológica",
      "Evitación experiencial",
      "Conducta gobernada por reglas",
      "Sensibilidad al contexto"
    ]
  },
  intervencion: {
    label: "Herramienta de medición",
    mandatory: [],
    optional: [
      "Autorregistro diario",
      "Escala Likert de malestar",
      "Cuestionario PHQ-9",
      "Cuestionario GAD-7",
      "AAQ-II (evitación experiencial)",
      "CFQ (fusión cognitiva)",
      "Valuing Questionnaire (VQ)",
      "Registro de frecuencia conductual",
      "Registro de duración conductual",
      "Checklist de adherencia",
      "Escala de bienestar percibido",
      "Escala de calidad del sueño",
      "Registro de cumplimiento de tareas",
      "Rúbrica de participación"
    ]
  },
  variable: {
    label: "Variable observable / criterio de medición",
    mandatory: [],
    optional: [
      "Frecuencia",
      "Duración",
      "Intensidad percibida",
      "Latencia",
      "Cumplimiento de tareas",
      "Asistencia",
      "Adhesión",
      "Evitación",
      "Uso de habilidades",
      "Bienestar percibido",
      "Malestar percibido",
      "Rendimiento académico",
      "Rendimiento laboral",
      "Calidad del sueño",
      "Interacción social"
    ]
  },
  complejidad: {
    label: "Nivel de dificultad / alcance",
    mandatory: [],
    optional: ["Simple", "Intermedia", "Alta", "Exploratoria"]
  }
};

const DEFAULT_SELECTED_CATEGORIES = ["poblacion", "contexto", "tema", "proceso"];
const CONTEXT_EXCLUSIONS_BY_POPULATION = {
  "Niños": ["Universidad", "Trabajo", "Empresa"],
  "Adolescentes": ["Trabajo", "Empresa"],
  "Adultos mayores": ["Escuela"]
};

const els = {
  categoriesGrid: document.getElementById("categoriesGrid"),
  throwBtn: document.getElementById("throwBtn"),
  useComboBtn: document.getElementById("useComboBtn"),
  resultChips: document.getElementById("resultChips"),
  resultSentence: document.getElementById("resultSentence"),
  ideaInput: document.getElementById("ideaInput"),
  saveIdeaBtn: document.getElementById("saveIdeaBtn"),
  resetInputBtn: document.getElementById("resetInputBtn"),
  storageStatus: document.getElementById("storageStatus"),
  ideasList: document.getElementById("ideasList"),
  clearAllBtn: document.getElementById("clearAllBtn"),
  exportIdeasBtn: document.getElementById("exportIdeasBtn"),
  ideaTemplate: document.getElementById("ideaTemplate")
};

let currentCombinationText = "";
let ideas = loadIdeas();
let editingIdeaId = null;

init();

function init() {
  renderCategories();
  renderIdeas();
  bindEvents();
}

function bindEvents() {
  els.throwBtn.addEventListener("click", generateCombination);
  els.useComboBtn.addEventListener("click", useCombinationInIdea);
  els.saveIdeaBtn.addEventListener("click", saveIdea);
  els.resetInputBtn.addEventListener("click", () => {
    els.ideaInput.value = "";
    editingIdeaId = null;
    els.saveIdeaBtn.textContent = "Guardar";
    els.useComboBtn.disabled = !currentCombinationText;
    setStatus("Campo limpiado.");
  });

  els.exportIdeasBtn.addEventListener("click", exportAllIdeas);

  els.clearAllBtn.addEventListener("click", () => {
    if (!ideas.length) {
      setStatus("No hay ideas para eliminar.");
      return;
    }

    const confirmDelete = window.confirm("Se eliminaran todas las ideas guardadas. Deseas continuar?");
    if (!confirmDelete) return;

    ideas = [];
    persistIdeas();
    renderIdeas();
    setStatus("Lista vaciada.");
  });

  els.ideasList.addEventListener("click", onIdeaActionClick);
}

function renderCategories() {
  const fragment = document.createDocumentFragment();

  Object.entries(BOLILLERO_DATA).forEach(([key, category]) => {
    const article = document.createElement("label");
    article.className = "category-item selectable";
    article.innerHTML = `
      <input type="checkbox" data-category-key="${key}" ${
        DEFAULT_SELECTED_CATEGORIES.includes(key) ? "checked" : ""
      } />
      <span>${category.label}</span>
    `;

    fragment.appendChild(article);
  });

  els.categoriesGrid.innerHTML = "";
  els.categoriesGrid.appendChild(fragment);
}

function generateCombination() {
  const selectedCategoryKeys = getSelectedCategoryKeys();
  if (!selectedCategoryKeys.length) {
    setStatus("Selecciona al menos una categoría para tirar.");
    return;
  }

  const selected = [];

  selectedCategoryKeys.forEach((key) => {
    const value = pickCategoryValue(key, selected);
    if (value) selected.push({ category: key, value });
  });

  if (!selected.length) {
    setStatus("No se pudo generar una tirada con la selección actual.");
    return;
  }

  const coherencyNote = buildCoherencyNote(selected);

  currentCombinationText = selected.map((item) => item.value).join(" + ");

  els.resultSentence.textContent = currentCombinationText;
  els.resultSentence.classList.remove("reveal");
  // Restart animation for each throw.
  void els.resultSentence.offsetWidth;
  els.resultSentence.classList.add("reveal");

  renderResultChips(selected);
  els.useComboBtn.disabled = false;
  setStatus(coherencyNote);
}

function getSelectedCategoryKeys() {
  const checkboxes = els.categoriesGrid.querySelectorAll("input[data-category-key]");
  return Array.from(checkboxes)
    .filter((checkbox) => checkbox.checked)
    .map((checkbox) => checkbox.dataset.categoryKey);
}

function pickCategoryValue(key, selected) {
  const category = BOLILLERO_DATA[key];
  let pool = [...category.mandatory, ...category.optional];

  if (key === "contexto") {
    const population = selected.find((item) => item.category === "poblacion")?.value;
    if (population && CONTEXT_EXCLUSIONS_BY_POPULATION[population]) {
      const exclusions = CONTEXT_EXCLUSIONS_BY_POPULATION[population];
      const filtered = pool.filter((context) => !exclusions.includes(context));
      if (filtered.length) pool = filtered;
    }
  }

  return pool.length ? randomFrom(pool) : null;
}

function buildCoherencyNote(selected) {
  const population = selected.find((item) => item.category === "poblacion")?.value;
  const context = selected.find((item) => item.category === "contexto")?.value;

  if (!population || !context) {
    return "";
  }

  const excludedContexts = CONTEXT_EXCLUSIONS_BY_POPULATION[population] || [];
  if (excludedContexts.includes(context)) {
    return "Revisa coherencia población-contexto antes de guardar la idea.";
  }

  return "";
}

function renderResultChips(items) {
  els.resultChips.innerHTML = "";
  const fragment = document.createDocumentFragment();

  items.forEach((item) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = `${BOLILLERO_DATA[item.category].label}: ${item.value}`;
    fragment.appendChild(chip);
  });

  els.resultChips.appendChild(fragment);
}

function useCombinationInIdea() {
  if (!currentCombinationText) return;

  const preface = "Disparador: ";
  const triggerLine = `${preface}${currentCombinationText}`;
  const existing = els.ideaInput.value.trim();

  if (els.ideaInput.value.includes(triggerLine)) {
    els.useComboBtn.disabled = true;
    setStatus("Esta tirada ya fue agregada al editor.");
    return;
  }

  if (!existing) {
    els.ideaInput.value = `${triggerLine}\n\nMi idea:`;
  } else {
    els.ideaInput.value += `\n\n${triggerLine}`;
  }

  els.ideaInput.focus();
  els.useComboBtn.disabled = true;
  setStatus("Combinacion insertada en el campo de idea.");
}

function saveIdea() {
  const text = els.ideaInput.value.trim();
  if (!text) {
    setStatus("Escribe una idea antes de guardar.");
    return;
  }

  const selectedCategoryKeys = getSelectedCategoryKeys();
  const selectedCategoryLabels = selectedCategoryKeys.map((key) => BOLILLERO_DATA[key].label);

  if (editingIdeaId) {
    const editingIdea = ideas.find((entry) => entry.id === editingIdeaId);
    if (!editingIdea) {
      setStatus("No se encontro la idea a editar.");
      return;
    }

    editingIdea.text = text;
    editingIdea.selectedCategoryLabels = selectedCategoryLabels;
    editingIdea.combination = currentCombinationText || editingIdea.combination || "";
    editingIdea.updatedAt = new Date().toISOString();

    persistIdeas();
    renderIdeas();
    els.ideaInput.value = "";
    editingIdeaId = null;
    els.saveIdeaBtn.textContent = "Guardar";
    setStatus("Idea actualizada.");
    return;
  }

  const item = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()),
    text,
    createdAt: new Date().toISOString(),
    selectedCategoryLabels,
    combination: currentCombinationText || ""
  };

  ideas.unshift(item);
  const success = persistIdeas();

  if (!success) {
    ideas.shift();
    return;
  }

  els.ideaInput.value = "";
  els.saveIdeaBtn.textContent = "Guardar";
  renderIdeas();
  setStatus("Idea guardada.");
}

function onIdeaActionClick(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const item = event.target.closest(".idea-item");
  if (!item) return;

  const id = item.dataset.id;
  const action = button.dataset.action;
  const idea = ideas.find((entry) => entry.id === id);

  if (!idea) return;

  if (action === "delete") {
    ideas = ideas.filter((entry) => entry.id !== id);
    persistIdeas();
    renderIdeas();
    setStatus("Idea eliminada.");
    return;
  }

  if (action === "edit") {
    editingIdeaId = idea.id;
    els.ideaInput.value = idea.text;
    els.saveIdeaBtn.textContent = "Actualizar";
    els.ideaInput.focus();
    setStatus("Editando idea seleccionada.");
    return;
  }

  if (action === "copy") {
    navigator.clipboard
      .writeText(idea.text)
      .then(() => setStatus("Idea copiada."))
      .catch(() => setStatus("No se pudo copiar la idea."));
  }
}

function renderIdeas() {
  els.ideasList.innerHTML = "";

  if (!ideas.length) {
    const empty = document.createElement("li");
    empty.className = "idea-item";
    empty.innerHTML = "<p class='idea-text'>Todavia no hay ideas guardadas.</p>";
    els.ideasList.appendChild(empty);
    return;
  }

  const fragment = document.createDocumentFragment();

  ideas.forEach((idea) => {
    const node = els.ideaTemplate.content.firstElementChild.cloneNode(true);
    node.dataset.id = idea.id;
    node.querySelector(".idea-text").textContent = idea.text;
    const date = new Date(idea.updatedAt || idea.createdAt);
    node.querySelector(".idea-date").textContent = date.toLocaleString("es-AR", {
      dateStyle: "medium",
      timeStyle: "short"
    });

    if (Array.isArray(idea.selectedCategoryLabels) && idea.selectedCategoryLabels.length) {
      const categoryNote = document.createElement("small");
      categoryNote.className = "idea-date";
      categoryNote.textContent = `Categorias: ${idea.selectedCategoryLabels.join(" | ")}`;
      node.querySelector(".idea-content").appendChild(categoryNote);
    }

    fragment.appendChild(node);
  });

  els.ideasList.appendChild(fragment);
}

function loadIdeas() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter((item) => item && typeof item.text === "string" && item.text.trim());
  } catch (_err) {
    setStatus("No se pudieron cargar ideas anteriores. Se iniciara una lista nueva.");
    return [];
  }
}

function persistIdeas() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ideas));
    return true;
  } catch (_err) {
    setStatus("No se pudo guardar en localStorage. Revisa espacio disponible o permisos.");
    return false;
  }
}

function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function setStatus(message) {
  els.storageStatus.textContent = message;
}

function exportAllIdeas() {
  if (!ideas.length) {
    setStatus("No hay ideas para exportar.");
    return;
  }

  const lines = ["Bolillero TIF - Ideas guardadas", ""];

  ideas.forEach((idea, index) => {
    const timestamp = new Date(idea.updatedAt || idea.createdAt).toLocaleString("es-AR", {
      dateStyle: "medium",
      timeStyle: "short"
    });
    const categories = Array.isArray(idea.selectedCategoryLabels) && idea.selectedCategoryLabels.length
      ? idea.selectedCategoryLabels.join(" | ")
      : "No especificadas";
    const combination = idea.combination ? idea.combination : "Sin combinacion registrada";

    lines.push(`${index + 1}. Fecha: ${timestamp}`);
    lines.push(`   Categorias seleccionadas: ${categories}`);
    lines.push(`   Tirada asociada: ${combination}`);
    lines.push(`   Idea: ${idea.text.replace(/\n/g, " ")}`);
    lines.push("");
  });

  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  const today = new Date().toISOString().slice(0, 10);
  anchor.href = url;
  anchor.download = `ideas-bolillero-${today}.txt`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
  setStatus("Archivo .txt generado con todas las ideas.");
}
