const policies = {
    no_action: "不加算力",
    threshold: "按积压分算力",
    call_only_plan: "只看服务调用",
    coupled_plan: "同时看服务调用和谁共用 CPU",
};
const mechanisms = {
    healthy: "共用 CPU，库存正常",
    coupled_fault: "共用 CPU，库存故障",
    healthy_fixed_host_shares: "固定每个服务能用的算力，库存正常",
    fixed_host_shares: "固定每个服务能用的算力，库存故障",
    without_order_inventory_call: "库存故障，订单跳过库存",
    without_retries: "库存故障，失败后不重试",
};
const feedbackStrategies = {
    threshold: "按告警分算力",
    one_shot: "只分一次算力",
    feedback: "收到新告警后可再调整",
    guarded: "证据足够、风险低时才调整",
};
const topologyStages = {
    healthy: { status: "正常运行", order: "调用库存", inventory: "可响应", payment: "独立请求", paymentCore: "CPU 核 0", placement: "库存与支付共用核 0" },
    fault: { status: "库存过载", order: "调用库存", inventory: "过载", payment: "独立请求", paymentCore: "CPU 核 0", placement: "库存与支付共用核 0" },
    coupling: { status: "故障传导", order: "等待库存", inventory: "过载", payment: "共用算力", paymentCore: "CPU 核 0", placement: "库存与支付共用核 0" },
    schedule: { status: "支付换核", order: "仍等库存", inventory: "仍过载", payment: "已换核", paymentCore: "CPU 核 3", placement: "支付从核 0 移到核 3" },
};
const containerConditions = {
    healthy_shared: "正常运行，支付和库存共用一核",
    overload_shared: "库存过载，支付和库存共用一核",
    overload_separate: "库存过载，支付换到另一核",
};
const replaySteps = {
    healthy_shared: { stage: "healthy", title: "订单和支付都能完成", copy: "订单正常收到库存回复，支付和库存共用一个核。" },
    overload_shared: { stage: "coupling", title: "库存过载，订单请求超时", copy: "订单要等库存回复。支付和库存仍在同一个核上。" },
    overload_separate: { stage: "schedule", title: "支付变快，订单还在等库存", copy: "库存压力一样，只把支付换到另一核。订单仍需要库存回复。" },
};

const pages = [...document.querySelectorAll("[data-page]")];
const scenes = [...document.querySelectorAll("[data-scene]")];
const chapters = [...document.querySelectorAll("[data-chapter]")];
const spreadIntro = document.querySelector(".spread-intro");
const spreadStage = spreadIntro.querySelector(".spread-stage");
const hardwareView = document.getElementById("hardware-view");
const workspace = document.querySelector("#workspace");
const scenario = document.querySelector("#scenario");
const networkTemplate = document.querySelector("#network-template");
const networks = Object.fromEntries([...document.querySelectorAll("[data-network]")].map(host => {
    const network = networkTemplate.content.firstElementChild.cloneNode(true);
    network.addEventListener("click", event => {
        const point = event.target.closest("button[data-service]");
        if (point) selectNetworkService(network, point);
    });
    host.append(network);
    return [host.dataset.network, network];
}));
const graphObserver = new ResizeObserver(entries => {
    entries.forEach(entry => layoutNetwork(entry.target));
});
Object.values(networks).forEach(topology => {
    const graph = topology.querySelector(".network-graph");
    if (graph) graphObserver.observe(graph);
});
const replayButtons = [...document.querySelectorAll("[data-proof-step]")];
const motion = matchMedia("(prefers-reduced-motion: no-preference)");
const integer = new Intl.NumberFormat("zh-CN");
const decimal = new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 2, minimumFractionDigits: 2 });
let experiment;
let currentPage = "home";
let activeScene;
let frame = 0;
let previousSpread = -1;

function markCurrent(link, active, type) {
    if (active) link.setAttribute("aria-current", type);
    else link.removeAttribute("aria-current");
}

function selectNetworkService(topology, point) {
    const service = point.dataset.service;
    const active = topology.dataset.selectedService === service ? "" : service;
    topology.dataset.selectedService = active;
    topology.querySelectorAll("[data-service]").forEach(node => {
        node.setAttribute("aria-pressed", String(node.dataset.service === active));
    });
    topology.querySelectorAll("[data-match]").forEach(wire => {
        wire.dataset.active = String(wire.dataset.match === active);
    });
    topology.querySelector("[data-match-label]").textContent = active
        ? "同一服务 · " + point.textContent.trim()
        : "虚线连接同一服务";
}

function layoutNetwork(graph) {
    if (!graph?.clientWidth) return;
    const points = new Map([...graph.querySelectorAll("[data-point]")].map(point => {
        const box = point.getBoundingClientRect();
        return [point.dataset.point, {
            x: box.left + box.width / 2,
            y: box.top + box.height / 2,
            halfWidth: box.width / 2,
            halfHeight: box.height / 2,
            round: Boolean(point.closest(".graph-nodes")),
        }];
    }));
    graph.querySelectorAll(".graph-wires").forEach(layer => {
        const origin = layer.getBoundingClientRect();
        [...layer.children].forEach(wire => {
            const from = points.get(wire.dataset.from);
            const to = points.get(wire.dataset.to);
            const dx = to.x - from.x;
            const dy = to.y - from.y;
            const distance = Math.hypot(dx, dy);
            const x = dx / distance;
            const y = dy / distance;
            const inset = point => point.round ? point.halfWidth
                : Math.min(point.halfWidth / Math.abs(x), point.halfHeight / Math.abs(y));
            const start = inset(from) + 2;
            wire.style.left = (from.x - origin.left + start * x) + "px";
            wire.style.top = (from.y - origin.top + start * y) + "px";
            wire.style.width = Math.max(0, distance - start - inset(to) - 3) + "px";
            wire.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
        });
    });
}

function setTopologyStage(topology, stage) {
    const changed = topology.dataset.stage !== stage;
    topology.dataset.stage = stage;
    const labels = topologyStages[stage];
    topology.querySelector("[data-topology-status]").textContent = labels.status;
    topology.querySelectorAll("[data-network-label]").forEach(label => {
        label.textContent = labels[label.dataset.networkLabel];
    });
    layoutNetwork(topology.querySelector(".network-graph"));
    if (motion.matches && changed) {
        topology.querySelectorAll(".graph-signal").forEach(signal => {
            signal.getAnimations().forEach(animation => animation.cancel());
            const wire = signal.parentElement;
            const travel = wire.clientWidth - signal.offsetWidth - 5;
            if (travel <= 0 || (wire.dataset.kind === "payment-separate" && stage !== "schedule")) return;
            signal.animate([
                { opacity: 0, transform: "translateX(0)" },
                { opacity: 1, offset: 0.22 },
                { opacity: 1, transform: `translateX(${travel}px)`, offset: 0.78 },
                { opacity: 0, transform: `translateX(${travel}px)` },
            ], { duration: 760, easing: "ease-in-out" });
        });
    }
}

function easeBetween(value, start, end) {
    const progress = Math.max(0, Math.min(1, (value - start) / (end - start)));
    return progress * progress * (3 - 2 * progress);
}

function paintSpread() {
    let progress = 1;
    if (motion.matches) {
        const stickyTop = parseFloat(getComputedStyle(spreadIntro).getPropertyValue("--spread-top"));
        const travel = Math.max(1, spreadIntro.offsetHeight - spreadStage.offsetHeight);
        const scrolled = stickyTop - spreadIntro.getBoundingClientRect().top;
        progress = Math.max(0, Math.min(1, scrolled / travel));
    }
    if (progress === previousSpread) return;
    previousSpread = progress;
    spreadStage.style.setProperty("--spread", easeBetween(progress, .03, .81));
    spreadStage.style.setProperty("--title-alpha", easeBetween(progress, .44, .68));
    spreadStage.style.setProperty("--detail-alpha", easeBetween(progress, .64, .87));
    spreadStage.style.setProperty("--light", 100 * easeBetween(progress, .64, .92) + "%");
}

function paintScene() {
    frame = 0;
    if (currentPage !== "showcase") return;
    paintSpread();
    const boxes = scenes.map(node => node.getBoundingClientRect());
    const line = innerHeight * .52;
    const edge = innerHeight * .15;
    const boundaries = boxes.slice(1).map((box, index) => (box.top + boxes[index].bottom) / 2);
    const index = boundaries.filter(boundary => line >= boundary).length;
    const distance = Math.min(line - (boundaries[index - 1] ?? -Infinity), (boundaries[index] ?? Infinity) - line);
    const opacity = Math.max(0, Math.min(1, distance / Math.max(1, edge)));
    const scene = scenes[index];
    scene.style.setProperty("--scene-opacity", (opacity * opacity * (3 - 2 * opacity)).toFixed(3));
    if (motion.matches && !scene.hasAttribute("data-title-visible")) {
        const title = scene.querySelector("h1, h2");
        if (title.getBoundingClientRect().top < innerHeight * .86) {
            scene.setAttribute("data-title-visible", "");
        }
    }
    if (index === activeScene) return;
    activeScene = index;
    scenes.forEach((scene, number) => {
        scene.dataset.active = String(number === index);
        if (number !== index) {
            scene.style.setProperty("--scene-opacity", "0");
            scene.removeAttribute("data-title-visible");
        }
    });
    chapters.forEach((link, number) => markCurrent(link, number === index, "location"));
    setTopologyStage(networks.showcase, scenes[index].dataset.scene);
}

function scheduleScene() {
    if (!frame && currentPage === "showcase") frame = requestAnimationFrame(paintScene);
}

function showPage() {
    const legacy = { "#mechanism": "#/showcase/coupling", "#comparison": "#/decision", "#validation": "#/evidence" };
    const hash = legacy[location.hash] ?? location.hash;
    const [, requested, chapter] = hash.split("/");
    const page = pages.find(node => node.dataset.page === requested) ?? pages[0];
    const switching = currentPage !== page.dataset.page;
    currentPage = page.dataset.page;
    pages.forEach(node => { node.hidden = node !== page; });
    workspace.value = currentPage;
    document.querySelectorAll("[data-nav]").forEach(link => markCurrent(link, link.dataset.nav === currentPage, "page"));
    document.documentElement.classList.toggle("showcase-open", currentPage === "showcase");

    if (currentPage === "showcase") {
        const target = chapter === "hardware" ? hardwareView : scenes.find(node => node.dataset.scene === chapter);
        if (switching) window.scrollTo({ top: 0, behavior: "instant" });
        if (target) target.scrollIntoView({ block: "start", behavior: switching || !motion.matches ? "instant" : "smooth" });
        else if (!switching) window.scrollTo({ top: 0, behavior: motion.matches ? "smooth" : "instant" });
        paintScene();
    } else {
        if (currentPage === "case" && chapter === "case-source") document.getElementById("case-source").open = true;
        if (currentPage === "case") layoutNetwork(networks.evidence.querySelector(".network-graph"));
        const target = chapter ? document.getElementById(chapter) : null;
        if (target?.matches("[data-page-anchor]") && page.contains(target) && !target.hidden) {
            target.scrollIntoView({ block: "start", behavior: switching || !motion.matches ? "instant" : "smooth" });
        } else {
            window.scrollTo({ top: 0, behavior: "instant" });
        }
    }
}

history.scrollRestoration = "manual";
window.addEventListener("hashchange", showPage);
window.addEventListener("scroll", scheduleScene, { passive: true });
window.addEventListener("scrollend", scheduleScene);
window.addEventListener("resize", scheduleScene);
motion.addEventListener("change", scheduleScene);
workspace.addEventListener("change", () => {
    location.hash = workspace.value === "home" ? "#/" : "#/" + workspace.value;
});
document.addEventListener("click", event => {
    const link = event.target.closest('a[href^="#/"]');
    if (link?.hash && link.hash === location.hash) {
        event.preventDefault();
        showPage();
    }
});
document.addEventListener("focusin", event => {
    const scene = event.target.closest('[data-scene][data-active="false"]');
    if (scene && motion.matches && event.target.matches(":focus-visible")) {
        event.target.scrollIntoView({ block: "center", behavior: "instant" });
        paintScene();
    }
});
showPage();

function value(selector, content) {
    document.querySelectorAll(selector).forEach(node => { node.textContent = content; });
}

function renderChart(chart, rows) {
    const baseline = rows.find(row => row.policy === "threshold").failed_total;
    const max = Math.max(1, ...rows.map(row => row.failed_total));
    const ratio = max / 4;
    const unit = Math.max(1, 10 ** Math.floor(Math.log10(ratio)));
    const step = [1, 2, 2.5, 5, 10].map(n => n * unit).find(n => n >= ratio && Number.isInteger(n)) ?? unit * 10;
    const ceiling = step * 4;
    const names = {
        no_action: "不加算力",
        threshold: "按积压分算力",
        call_only_plan: "只看服务调用",
        coupled_plan: "调用＋共用 CPU",
    };
    const el = (tag, name, words) => {
        const node = document.createElement(tag);
        node.className = name;
        if (words != null) node.textContent = words;
        return node;
    };
    chart.replaceChildren();
    chart.classList.add("failure-chart");
    chart.setAttribute("role", "group");
    const measure = el("p", "failure-chart-unit", "失败请求数（次）");
    measure.setAttribute("aria-hidden", "true");
    const layout = el("div", "failure-chart-layout");
    const grid = el("div", "failure-chart-grid");
    grid.setAttribute("aria-hidden", "true");
    for (let tick = 0; tick <= 4; tick += 1) {
        const line = el("div", "failure-chart-tick");
        line.style.bottom = (25 * tick) + "%";
        line.append(el("span", "", integer.format(step * tick)));
        grid.append(line);
    }
    const columns = el("ul", "failure-chart-columns");
    for (const [index, { policy, failed_total }] of rows.entries()) {
        const column = el("li", "failure-chart-item");
        column.dataset.policy = policy;
        column.style.setProperty("--failure-height", (100 * failed_total / ceiling) + "%");
        column.style.setProperty("--failure-delay", (55 * index) + "ms");
        const track = el("div", "failure-chart-track");
        const body = el("div", "failure-chart-bar");
        body.setAttribute("aria-hidden", "true");
        const count = el("strong", "failure-chart-count", integer.format(failed_total));
        const name = el("span", "failure-chart-name", names[policy]);
        name.title = policies[policy];
        const difference = failed_total - baseline;
        const sign = difference > 0 ? "+" : difference < 0 ? "−" : "";
        const note = el("small", "failure-chart-delta", policy === "threshold" ? "对照" : sign + integer.format(Math.abs(difference)) + " 次");
        note.dataset.direction = difference < 0 ? "less" : difference > 0 ? "more" : "same";
        track.append(body, count);
        column.append(track, name, note);
        columns.append(column);
    }
    layout.append(grid, columns);
    chart.append(measure, layout);
}

function renderTable(body, rows) {
    body.replaceChildren();
    for (const [label, ...values] of rows) {
        const row = body.insertRow();
        const heading = document.createElement("th");
        heading.scope = "row";
        heading.textContent = label;
        row.append(heading);
        for (const result of values) row.insertCell().textContent = result;
    }
}

function renderFailureDifference(id, difference) {
    const readout = document.getElementById(id);
    const text = difference === 0 ? "失败次数相同" : (difference < 0 ? "少 " : "多 ") + integer.format(Math.abs(difference)) + " 次失败";
    readout.textContent = text;
    readout.dataset.direction = Math.sign(difference);
    return text;
}

function average(rows, key) {
    const values = rows.map(row => row[key]).filter(item => item !== "" && item != null).map(Number);
    return values.length ? decimal.format(values.reduce((sum, item) => sum + item, 0) / values.length) : "—";
}

function renderScenario() {
    if (!experiment) return;
    const all = scenario.value === "all";
    const selected = all ? experiment.runs : experiment.runs.filter(row => row.scenario === scenario.value);
    const groups = Object.keys(policies).map(policy => {
        const runs = selected.filter(row => row.policy === policy);
        return { policy, runs, failed_total: runs.reduce((sum, row) => sum + Number(row.failed), 0) };
    });
    value("#scenario-status", groups[0].runs.length + " 组请求，每组试 4 种做法");
    const counts = Object.fromEntries(groups.map(row => [row.policy, row.failed_total]));
    const vsThreshold = renderFailureDifference("decision-vs-threshold", counts.coupled_plan - counts.threshold);
    const vsSingle = renderFailureDifference("decision-vs-single", counts.coupled_plan - counts.call_only_plan);
    const difference = counts.coupled_plan - counts.threshold;
    value("#decision-verdict", difference > 0 ? "双层方案没赢过按积压分算力" : difference === 0 ? "两种方案的失败数相同" : "这个场景下，双层方案失败更少");
    value("#scenario-note", "这是模拟对照，不是容器实测。双层方案比按积压分算力" + vsThreshold + "，比只看服务调用" + vsSingle + "。");
    renderChart(document.querySelector('[data-chart="decision"]'), groups);
    renderTable(document.querySelector("#strategy-metrics"), groups.map(({ policy, runs }) => [
        policies[policy], average(runs, "p99_seconds"), average(runs, "recovery_seconds_after_fault_end"),
        average(runs, "extra_used_core_seconds"), average(runs, "planning_ms"),
    ]));
}

function renderFeedback(report) {
    const { cases, inference, strategies } = report;
    const initial = inference.initial_probabilities;
    const updated = inference.updated_probabilities;
    value("#feedback-inference",
        `${cases} 组模拟实验里，第一次判对故障类型的有 ${initial.correct} 组，加入后续告警后有 ${updated.correct} 组。`);
    value("#feedback-score",
        `Brier 分数用来衡量预测的概率和实际结果有多接近，越低越好。加入后续告警后，分数从 ${decimal.format(initial.brier)} 降到 ${decimal.format(updated.brier)}。`);
    renderTable(document.querySelector("#feedback-strategies"), Object.entries(feedbackStrategies).map(([id, label]) => {
        const row = strategies[id];
        return [label, integer.format(row.failed_total), row.times_reallocated,
            `${row.better_than_one_shot} / ${row.worse_than_one_shot}`];
    }));
    value("#feedback-note",
        `多检查新告警、预计收益和风险后，调整次数从 ${strategies.feedback.times_reallocated} 次降到 ${strategies.guarded.times_reallocated} 次。这轮各方案的请求耗时（P99）和恢复时间相同。`);
    document.querySelector("#feedback-evidence").hidden = false;
}

function showFailureRatio(route) {
    return integer.format(route.failed) + "/" + integer.format(route.requests);
}

function showLatency(route) {
    return route.p99_success_ms == null ? "—" : decimal.format(route.p99_success_ms);
}

function renderContainerPolicies({ budget, pairs }) {
    const roleNames = { order: "订单", payment: "支付", inventory: "库存", catalog: "目录" };
    const profileNames = { order_heavy: "订单较忙", payment_heavy: "支付较忙", mixed: "混合负载" };
    const summarize = (policy, count) => pairs.reduce((total, pair) => total + count(pair.arms[policy]), 0);
    const requests = summarize("queue", arm => arm.requests);
    value("#home-instrument-title", "同预算下的失败请求");
    value("[data-policy-scope]", `${pairs.length} 组配对实测，每种方案 ${integer.format(requests)} 次请求。`);
    for (const policy of ["queue", "coupled"]) {
        value(`[data-policy-total="${policy}"]`, integer.format(summarize(policy, arm => arm.failed)));
    }
    for (const role of ["order", "payment", "inventory"]) {
        const before = summarize("queue", arm => arm.routes[role]);
        const after = summarize("coupled", arm => arm.routes[role]);
        value(`[data-policy-tradeoff="${role}"]`, `${integer.format(before)} → ${integer.format(after)}`);
    }
    value("#policy-budget-note", `每轮额外上限 ${budget.extra_cpu} 核，观察 ${budget.window_seconds} 秒，最多 ${budget.core_seconds} 核秒。`);
    const describeArm = arm => `给${roleNames[arm.target]} · 失败 ${integer.format(arm.failed)}`;
    renderTable(document.querySelector("#policy-pairs"), pairs.map(({ profile, arms }) => [
        profileNames[profile], describeArm(arms.queue), describeArm(arms.coupled), integer.format(arms.queue.requests),
    ]));
    value("#container-progress", "已完成四服务故障回放和六组配对调度实测。下一步验证实时调度与更大集群。");
    document.querySelectorAll("[data-policy-fallback]").forEach(node => { node.hidden = true; });
    document.querySelectorAll("[data-policy-detail]").forEach(node => { node.hidden = false; });
    if (location.hash === "#/evidence/scheduling-evidence") {
        document.querySelector("#scheduling-evidence").scrollIntoView({ block: "start", behavior: "instant" });
    }
}

function renderReplay(groups, step) {
    const { order, payment } = groups[step].measurement.routes;
    const { stage, title, copy } = replaySteps[step];
    const sharedLatency = groups.overload_shared.measurement.routes.payment;
    setTopologyStage(networks.evidence, stage);
    value("#replay-result-title", title);
    value("#replay-result-copy", step === "overload_separate"
        ? copy + "支付 P99 从 " + showLatency(sharedLatency) + " 降到 " + showLatency(payment) + " 毫秒。"
        : copy);
    value("#evidence-payment-ratio", showFailureRatio(payment));
    value("#evidence-order-ratio", showFailureRatio(order));
    value("#evidence-payment-time", showLatency(payment));
    replayButtons.forEach(button => {
        button.setAttribute("aria-pressed", String(button.dataset.proofStep === step));
    });
}

function renderCalibration(report) {
    const { healthy_shared: healthy, overload_shared: shared, overload_separate: separate } = report.groups;
    const initial = healthy.measurement.routes;
    const before = shared.measurement.routes;
    const after = separate.measurement.routes;
    value("#inventory-work", healthy.inventory_work_ms + " → " + shared.inventory_work_ms);
    value("#order-cascade", "订单失败从 " + showFailureRatio(initial.order) + " 增到 " + showFailureRatio(before.order) + "。");
    value('#latency-before, [data-payment-p99="before"]', showLatency(before.payment));
    value('#latency-after, [data-payment-p99="after"]', showLatency(after.payment));
    const beforeP99 = before.payment.p99_success_ms;
    const afterP99 = after.payment.p99_success_ms;
    if (Number.isFinite(beforeP99) && Number.isFinite(afterP99) && Math.max(beforeP99, afterP99) > 0) {
        const maxP99 = Math.max(beforeP99, afterP99);
        document.querySelectorAll("[data-position-bar]").forEach(bar => {
            const reading = bar.dataset.positionBar === "before" ? beforeP99 : afterP99;
            bar.style.setProperty("--position-share", Math.max(0, reading / maxP99) * 100 + "%");
        });
        const positionChart = document.querySelector("[data-position-chart]");
        const positionFallback = document.querySelector("[data-position-fallback]");
        if (positionChart) positionChart.hidden = false;
        if (positionFallback) positionFallback.hidden = true;
    }
    if (Number.isFinite(beforeP99) && beforeP99 > 0 && Number.isFinite(afterP99) && afterP99 < beforeP99) {
        value("[data-impact-delta]", "↓ " + Math.round(100 * (1 - afterP99 / beforeP99)) + "%");
        document.querySelectorAll("[data-impact-delta]").forEach(node => { node.hidden = false; });
    }
    value("#payment-outcome", "支付失败 " + showFailureRatio(before.payment) + " → " + showFailureRatio(after.payment));
    value("#order-outcome", "订单仍失败 " + showFailureRatio(after.order));
    value("[data-home-order-failures]", showFailureRatio(after.order));
    value("#container-test-scope", "在 Windows 电脑上实测，每组发送 " + integer.format(healthy.measurement.scheduled_requests) + " 次请求");
    renderTable(document.querySelector("#container-results"), Object.entries(containerConditions).map(([id, label]) => {
        const { order, payment } = report.groups[id].measurement.routes;
        return [label, showFailureRatio(order), showFailureRatio(payment), showLatency(payment)];
    }));
    value("#container-progress", "四个服务已在真实容器里跑过一轮。接下来复测，再试自动分配算力。");
    document.querySelectorAll("[data-calibration-detail], #container-evidence").forEach(node => { node.hidden = false; });
    renderReplay(report.groups, "overload_shared");
    if (location.hash === "#/evidence/container-evidence") {
        document.getElementById("container-evidence").scrollIntoView({ block: "start", behavior: "instant" });
    }
}

function render(data) {
    experiment = data;
    const { mechanisms: results, budget, route_order: routes } = data.summary;
    value('[data-budget="peak"]', integer.format(budget.peak_cores));
    value('[data-budget="total"]', integer.format(budget.core_seconds));
    document.getElementById("decision-budget").hidden = false;
    renderTable(document.querySelector("#mechanism-results"), Object.entries(mechanisms).map(([key, label]) =>
        [label, ...results[key].failed_by_route.map(number => integer.format(number))]));
    const order = routes.indexOf("order");
    const payment = routes.indexOf("payment");
    const failures = (condition, route) => results[condition].failed_by_route[route];
    const sharedExtra = failures("coupled_fault", payment) - failures("healthy", payment);
    const fixedExtra = failures("fixed_host_shares", payment) - failures("healthy_fixed_host_shares", payment);
    value("#simulation-order", "订单失败 " + failures("coupled_fault", order) + " → " + failures("without_order_inventory_call", order));
    value("#simulation-payment", "支付额外失败 " + sharedExtra + " → " + fixedExtra);
    if (data.feedback) renderFeedback(data.feedback);
    if (data.calibration) renderCalibration(data.calibration);
    if (data.container_policy) renderContainerPolicies(data.container_policy);
    renderScenario();
}

scenario.addEventListener("change", renderScenario);
replayButtons.forEach(button => {
    button.addEventListener("click", () => renderReplay(experiment.calibration.groups, button.dataset.proofStep));
});
if (window.zhidaPreviewData) render(window.zhidaPreviewData);
else fetch("/results/preview.json").then(response => {
    if (!response.ok) throw new Error("Unable to read experiment data");
    return response.json();
}).then(render).catch(() => {
    const status = document.querySelector("#load-state");
    status.hidden = false;
    status.textContent = "实验数据暂时无法读取，请刷新后重试。";
    value("#scenario-status", status.textContent);
});


const positioningCards = document.querySelectorAll("[data-positioning-card]");
if ("IntersectionObserver" in window) {
    const hardwareObserver = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        hardwareView.setAttribute("data-in-view", "");
        hardwareObserver.disconnect();
    }, { threshold: .22 });
    hardwareObserver.observe(hardwareView);
}
if ("IntersectionObserver" in window && positioningCards.length) {
    const positioningObserver = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("in-view");
            positioningObserver.unobserve(entry.target);
        }
    }, { threshold: 0.18 });
    document.getElementById("positioning").classList.add("position-motion");
    positioningCards.forEach(card => positioningObserver.observe(card));
}
