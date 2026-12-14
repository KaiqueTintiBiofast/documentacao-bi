
const workflowAreas = [
    {
        name: "01. Outros",
        icon: "",
        path: "1 - Outros/",
        workflows: [
            { file: "1.1-pacientes-por-unidade.html", title: "1.1 Pacientes por Unidade" }
        ]
    },
    {
        name: "02. Comercial",
        icon: "",
        path: "2 - Comercial/",
        workflows: [
            { file: "2.1 Convenio - Previsão.html", title: "2.1 Convênio - Previsão" },
            { file: "2.2 Convenio - Faturado.html", title: "2.2 Convênio - Faturado" },
            { file: "2.3-particular-recebimento-mes.html", title: "2.3 Particular - Recebimento mês" },
            { file: "2.4-novos-cpfs.html", title: "2.4 Novos CPFs" },
            { file: "2.5-medicos-demandantes.html", title: "2.5 Médicos Demandantes" },
            { file: "2.6-medicos-solicitantes-por-exame.html", title: "2.6 Médicos Solicitantes por Exame" },
            { file: "2.7-mes-crm-exame.html", title: "2.7 Mês × CRM × Exame" }
        ]
    },
    {
        name: "03. Faturamento",
        icon: "",
        path: "3 - Faturamento/",
        workflows: [
            { file: "3.1-faturamento-status-convenio.html", title: "3.1 Faturamento - Status por Data de Entrada [%Valor] - por Convênio" },
            { file: "3.2-particular-exames.html", title: "3.2 Particular - Exames" }
        ]
    },
    {
        name: "04. PCP",
        icon: "",
        path: "4 - PCP/",
        workflows: [
            { file: "4.1-total-pacientes-atendidos.html", title: "4.1 Total de pacientes atendidos" },
            { file: "4.2-comparativo-liberacao-posto.html", title: "4.2 Relatório Comparativo de Liberação por Posto de Coleta - Previa de Faturamento - Por Data de Assinatura" },
            { file: "4.3-Atualização de Dados.html", title: "4.3 Atualização de Dados" },
            { file: "4.4-exames-produzidos-assinatura.html", title: "4.4 Relatório de Exames Produzidos - Por Data de Assinatura" },
            { file: "4.5-relatorio-producao-medico-assinatura.html", title: "4.5 Relatório de Produção por Médico - Por Data de Assinatura" }
        ]
    },
    {
        name: "05. Estoque / Armazenamento",
        icon: "",
        path: "5 - Estoque-Armazenamento/",
        workflows: [
            { file: "5.1-total-recipiente-mes-unidade.html", title: "5.1 Total de Recipientes por Mês e Unidade" },
            { file: "5.2-recipientes-triados.html", title: "5.2 Recipientes Triados" }
        ]
    },
    {
        name: "06. Recursos Humanos",
        icon: "",
        path: "6 - Recursos-Humanos/",
        workflows: [
            { file: "6.1-controlid-dados-funcionarios-escalas-id.html", title: "6.1 ControlID - Dados Funcionários - Escalas ID" },
            { file: "6.2-controlid-escalas.html", title: "6.2 ControlID - Escalas" },
            { file: "6.3-controlid-dados-funcionarios.html", title: "6.3 ControlID - Dados Funcionários - API" },
            { file: "6.4-controlid-absenteismo-ativos.html", title: "6.4 ControlID - Absenteísmo - Ativos" },
            { file: "6.5-controlid-horas-extras.html", title: "6.5 ControlID - Horas Extras" },
            { file: "6.6-controlid-absenteismo-inativos.html", title: "6.6 ControlID - Absenteísmo - Inativos" },
            { file: "6.7-senior-x-controlid-salario-base.html", title: "6.7 Senior x ControlID - Salário Base" },
            { file: "6.8-senior-x-controlid-salario-descontos.html", title: "6.8 Senior x ControlID - Salário Descontos" }
        ]
    },
    {
        name: "07. Qualidade",
        icon: "",
        path: "7 - Qualidade/",
        workflows: [
            { file: "7.1-exames-realizados.html", title: "7.1 Exames Realizados por Setor" },
            { file: "7.2-tat-analitico.html", title: "7.2 TAT Analítico" },
            { file: "7.3-novas-coletas.html", title: "7.3 Novas Coletas" },
            { file: "7.4-novas-coletas-motivos.html", title: "7.4 Novas Coletas por Motivo" },
            { file: "7.5-exames-retificados.html", title: "7.5 Exames Retificados" },
            { file: "7.6-valores-criticos.html", title: "7.6 Valores Críticos" },
            { file: "7.7-qualis-status-nc.html", title: "7.7 QUALIS - Status NC" }
        ]
    }
];

/* =========================================================
   FUNÇÕES AUXILIARES
   ========================================================= */

/**
 * Normaliza caminhos para permitir comparações consistentes.
 */
function normalizePath(path) {
    let normalized = String(path || "");

    try {
        normalized = decodeURIComponent(normalized);
    } catch (error) {
        // Mantém o caminho original se a codificação for inválida.
    }

    return normalized
        .replace(/\/+$/, "")
        .toLocaleLowerCase("pt-BR");
}

/**
 * Compatibilidade com as duas estruturas:
 *
 * Formato antigo:
 * "4_1.html"
 *
 * Formato atual:
 * { file: "4_1.html", title: "PB 4.1 Novos CPFs" }
 */
function normalizeWorkflow(workflow) {
    if (typeof workflow === "string") {
        return {
            file: workflow,
            title: workflow.replace(/\.html?$/i, "")
        };
    }

    if (
        !workflow ||
        typeof workflow !== "object" ||
        typeof workflow.file !== "string" ||
        !workflow.file.trim()
    ) {
        return null;
    }

    return {
        file: workflow.file,
        title:
            typeof workflow.title === "string" &&
            workflow.title.trim()
                ? workflow.title.trim()
                : workflow.file.replace(/\.html?$/i, "")
    };
}

/**
 * Retorna os workflows válidos de uma área.
 */
function getAreaWorkflows(area) {
    if (!area || !Array.isArray(area.workflows)) {
        return [];
    }

    return area.workflows
        .map(normalizeWorkflow)
        .filter(Boolean);
}

/**
 * Cria um elemento HTML com texto seguro.
 */
function createElement(tagName, className, textContent) {
    const element = document.createElement(tagName);

    if (className) {
        element.className = className;
    }

    if (textContent !== undefined && textContent !== null) {
        element.textContent = textContent;
    }

    return element;
}

/**
 * Cria um caminho para um workflow.
 */
function getWorkflowPath(root, area, workflow) {
    const file = workflow.file.replace(/%/g, "%25");
    return `${root || ""}${area.path || ""}${file}`;
}

/**
 * Cria um identificador consistente para cada área.
 */
function getAreaId(area) {
    const slug = String(area.name || "")
        .replace(/^\d+\.\s*/, "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase("pt-BR")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

    return `area-${slug}`;
}

/**
 * Compara o caminho de um link com a página atual.
 */
function isCurrentPage(url) {
    try {
        const targetPath = new URL(url, document.baseURI).pathname;
        const currentPath = window.location.pathname;

        return normalizePath(targetPath) === normalizePath(currentPath);
    } catch (error) {
        return false;
    }
}

/* =========================================================
   SIDEBAR
   ========================================================= */

document.querySelectorAll(".sidebar-nav").forEach((nav) => {
    const root = nav.dataset.root || "";

    // Evita duplicar os itens caso a navegação já tenha sido montada.
    nav.replaceChildren();

    // -----------------------------------------------------
    // Link Início
    // -----------------------------------------------------

    const homeLink = createElement("a", "", "Início");
    homeLink.href = `${root}index.html`;

    if (isCurrentPage(homeLink.href)) {
        homeLink.setAttribute("aria-current", "page");
    }

    nav.append(homeLink);

    // -----------------------------------------------------
    // Grupos de áreas e workflows
    // -----------------------------------------------------

    workflowAreas.forEach((area) => {
        const details = document.createElement("details");
        details.className = "sidebar-group";

        const summary = document.createElement("summary");

        const areaIcon = area.icon ? `${area.icon} ` : "";
        summary.textContent = `${areaIcon}${area.name}`;

        details.append(summary);

        const workflows = getAreaWorkflows(area);

        workflows.forEach((workflow) => {
            const relativePath = getWorkflowPath(
                root,
                area,
                workflow
            );

            const link = createElement(
                "a",
                "",
                workflow.title
            );

            link.href = relativePath;
            link.dataset.workflowLink = "true";

            if (isCurrentPage(relativePath)) {
                link.setAttribute("aria-current", "page");
                details.open = true;
            }

            details.append(link);
        });

        nav.append(details);
    });
});

/* =========================================================
   BUSCA DE WORKFLOWS
   ========================================================= */

const search = document.getElementById("search");

if (search) {
    const cards = [
        ...document.querySelectorAll(".workflow-card")
    ];

    const emptyState = document.getElementById("search-empty");

    const sections = [
        ...document.querySelectorAll("[data-workflow-section]")
    ];

    search.addEventListener("input", () => {
        const value = search.value
            .trim()
            .toLocaleLowerCase("pt-BR");

        let visibleCount = 0;

        // Filtra os cards.
        cards.forEach((card) => {
            const section = card.closest("[data-workflow-section]");
            const sectionHeading = section
                ? section.querySelector(".workflow-heading")
                : null;
            const areaText = sectionHeading
                ? sectionHeading.textContent
                : section
                    ? section.getAttribute("aria-label")
                    : "";
            const cardText = (
                `${card.textContent || ""} ${areaText || ""}`
            ).toLocaleLowerCase("pt-BR");

            const matches = cardText.includes(value);

            card.hidden = !matches;

            if (matches) {
                visibleCount++;
            }
        });

        // Oculta as seções que não possuem cards visíveis.
        sections.forEach((section) => {
            const visibleCards = section.querySelectorAll(
                ".workflow-card:not([hidden])"
            );

            section.hidden = visibleCards.length === 0;
        });

        // Exibe a mensagem quando nenhum resultado é encontrado.
        if (emptyState) {
            emptyState.hidden = visibleCount > 0;
        }
    });
}

/* =========================================================
   CARDS DAS ÁREAS
   ========================================================= */

const areaCards = document.querySelector("[data-area-cards]");

if (areaCards) {
    areaCards.replaceChildren();

    workflowAreas.forEach((area) => {
        const link = document.createElement("a");

        link.className = "area-card";
        link.href = `#${getAreaId(area)}`;

        const strong = document.createElement("strong");
        const icon = area.icon ? `${area.icon} ` : "";

        strong.textContent = `${icon}${area.name}`;

        const span = document.createElement("span");
        const areaHeading = document.getElementById(getAreaId(area));
        const areaSection = areaHeading
            ? areaHeading.closest("[data-workflow-section]")
            : null;
        const workflowCount = areaSection
            ? areaSection.querySelectorAll(".workflow-card").length
            : getAreaWorkflows(area).length;

        span.textContent =
            `${workflowCount} ${workflowCount === 1 ? "workflow" : "workflows"}`;

        link.append(strong, span);
        areaCards.append(link);
    });
}

/* =========================================================
   SUMMARY / ÍNDICE DA DOCUMENTAÇÃO
   ========================================================= */

const summaryList = document.getElementById("summary-list");

if (summaryList) {
    summaryList.replaceChildren();

    const headings = [
        ...document.querySelectorAll(".section h2[id]")
    ];

    headings.forEach((heading) => {
        const item = document.createElement("li");

        const link = document.createElement("a");
        link.href = `#${heading.id}`;
        link.textContent = heading.textContent.trim();

        item.append(link);
        summaryList.append(item);
    });

    const summaryContainer = summaryList.closest(".summary");

    if (summaryContainer) {
        summaryContainer.hidden = headings.length === 0;
    }
}

/* =========================================================
   COPIAR SQL
   ========================================================= */

document.querySelectorAll("[data-copy-target]").forEach((button) => {
    button.addEventListener("click", async () => {
        const targetId = button.dataset.copyTarget;
        const statusId = button.dataset.copyStatus;

        const target = targetId
            ? document.getElementById(targetId)
            : null;

        const status = statusId
            ? document.getElementById(statusId)
            : null;

        if (!target || !status) {
            return;
        }

        try {
            if (!navigator.clipboard || !navigator.clipboard.writeText) {
                throw new Error("Clipboard API indisponível.");
            }

            await navigator.clipboard.writeText(target.innerText);
            const copyLabel =
                button.dataset.copyLabel || "Conteúdo";

            status.textContent =
                `${copyLabel} copiado para a área de transferência.`;
        } catch (error) {
            status.textContent =
                "Não foi possível copiar. Selecione e copie o SQL manualmente.";
        }
    });
});

/* =========================================================
   CONTADOR DE ACESSOS
   ========================================================= */

const accessKey = "workflow-access-counts";

const currentWorkflowLink = document.querySelector(
    ".sidebar-nav a[aria-current='page'][data-workflow-link='true']"
);

const isHomePage = Boolean(
    document.querySelector("[data-area-cards]")
);

let accessCounts = {};
let accessTrackingError = "";

// ---------------------------------------------------------
// Leitura e atualização do armazenamento local
// ---------------------------------------------------------

try {
    const storedCounts = JSON.parse(
        localStorage.getItem(accessKey) || "{}"
    );

    accessCounts =
        storedCounts &&
        typeof storedCounts === "object" &&
        !Array.isArray(storedCounts)
            ? storedCounts
            : {};

    if (!isHomePage && currentWorkflowLink) {
        const path = new URL(
            currentWorkflowLink.href,
            document.baseURI
        ).pathname;

        const previousCount = Number(accessCounts[path]) || 0;

        accessCounts[path] = previousCount + 1;

        localStorage.setItem(
            accessKey,
            JSON.stringify(accessCounts)
        );
    }
} catch (error) {
    accessCounts = {};

    accessTrackingError =
        "O navegador bloqueou o armazenamento local; " +
        "a contagem de acessos não estará disponível.";
}

// ---------------------------------------------------------
// Lista dos três workflows mais acessados
// ---------------------------------------------------------

const mostAccessed = document.querySelector(
    "[data-most-accessed]"
);

if (mostAccessed) {
    mostAccessed.replaceChildren();

    const documentedLinks = [
        ...document.querySelectorAll(
            "[data-workflow-link][data-documented='true']"
        )
    ];

    const accessedLinks = documentedLinks.filter((link) => {
        const path = new URL(
            link.href,
            document.baseURI
        ).pathname;

        return (Number(accessCounts[path]) || 0) > 0;
    });

    // Ordena do maior para o menor número de acessos.
    accessedLinks.sort((left, right) => {
        const leftPath = new URL(
            left.href,
            document.baseURI
        ).pathname;

        const rightPath = new URL(
            right.href,
            document.baseURI
        ).pathname;

        const leftCount = Number(accessCounts[leftPath]) || 0;
        const rightCount = Number(accessCounts[rightPath]) || 0;

        return rightCount - leftCount;
    });

    if (documentedLinks.length === 0) {
        mostAccessed.textContent =
            "Ainda não há workflows documentados.";
    } else if (accessTrackingError) {
        mostAccessed.textContent = accessTrackingError;
    } else if (accessedLinks.length === 0) {
        mostAccessed.textContent =
            "A lista será preenchida após acessos registrados neste navegador.";
    } else {
        // Exibe até três workflows com acessos registrados.
        accessedLinks.slice(0, 3).forEach((link) => {
            const item = document.createElement("li");
            const shortcut = link.cloneNode(true);

            shortcut.className = "";

            // Remove o contêiner visual do card, quando existir.
            const card = shortcut.querySelector(".card");

            if (card) {
                card.replaceWith(...card.childNodes);
            }

            item.append(shortcut);
            mostAccessed.append(item);
        });
    }
}

/* =========================================================
   DATA DA ÚLTIMA ATUALIZAÇÃO
   ========================================================= */

const updated = document.getElementById("updated");

if (updated) {
    const historyHeading = document.getElementById("historico");
    const historySection = historyHeading
        ? historyHeading.closest(".section")
        : null;
    const historyDate = historySection
        ? historySection.querySelector(
            "tbody tr:last-child td:first-child"
        )
        : null;

    updated.textContent = historyDate
        ? historyDate.textContent.trim()
        : "Data não registrada";
}