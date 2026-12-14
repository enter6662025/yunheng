(() => {
    "use strict";

    const replay = document.querySelector(".cloud-replay");
    const get = id => document.getElementById("replay-" + id);
    const pct = value => (value * 100).toFixed(1) + "%";
    const cores = value => Number(value.toFixed(2));
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const replaySpeed = 620;
    const reasons = {
        keep: "现有分配依然是最合适的候选，维持配额。",
        evidence: "新增观测不足，维持配额。",
        risk: "更换方案的恶化风险超过上限，维持配额。",
        gain: "预计减少的失败数未达到门槛，维持配额。",
        protect: "为提高算力申请按时完成率，转移备用 CPU。",
        move: "预计能减少失败，转移备用 CPU。",
    };
    let data, current;
    let position = 0;
    let time = 0;
    let frame = null;
    let replayStart = 0;
    let previousState = "";
    let previousAlertCount = -1;
    let observationNodes = [];
    let events = [];

    function option(value, label) {
        return new Option(label, value);
    }

    function allocation(row) {
        return Object.values(data.services).flatMap((name, index) =>
            row[index] ? [name + " +" + row[index] + " 核"] : []).join("、") || "维持基础配额";
    }

    function signalLabel(key) {
        const [kind, service] = key.split(":");
        return data.services[service] + (kind === "cpu" ? " CPU 压力" : " 请求失败率");
    }

    function prepareTimeline() {
        const placeholder = document.createElement("li");
        placeholder.className = "observation-empty";
        placeholder.textContent = "等待首个采样窗口。";
        observationNodes = current.alert_windows.map(({ time, signals }) => {
            const li = document.createElement("li");
            const stamp = document.createElement("span");
            const message = document.createElement("span");
            const warnings = Object.entries(signals).filter(([, flag]) => flag).map(([key]) => signalLabel(key));
            const observed = Object.keys(signals).length;
            stamp.className = "observation-time";
            stamp.textContent = "T+" + time + " s";
            message.textContent = warnings.length ? warnings.join("、") + "告警"
                : observed ? "已采集的信号未触发告警" : "本窗无可用观测";
            li.title = "已观测 " + observed + " / " + (Object.keys(data.services).length * 2) + " 项";
            li.classList.toggle("has-warning", warnings.length > 0);
            li.append(stamp, message);
            return li;
        });
        get("timeline").replaceChildren(placeholder, ...observationNodes);
        previousAlertCount = -1;
    }

    function renderTimeline() {
        const count = current.alert_windows.filter(row => row.time <= time).length;
        if (count === previousAlertCount) return;
        get("timeline").firstElementChild.hidden = count > 0;
        observationNodes.forEach((node, index) => {
            node.hidden = index >= count;
            node.classList.toggle("active", index === count - 1);
        });
        previousAlertCount = count;
    }

    function timing() {
        const delay = data.budget.activation_delay;
        const activeFrom = data.initial_at + delay;
        return { activeFrom, movesAt: data.replan_at + delay, expires: activeFrom + data.budget.duration };
    }

    function metricsCard(label, split, score) {
        return '<div class="replay-plan"><strong>' + label + '</strong><p>' + allocation(split) +
            '</p><small>预计申请完成率 <b>' + pct(score.rate) +
            '</b>' + (score.meets_slo ? ' · 达到目标' : ' · 低于目标') + '</small></div>';
    }

    function renderDecision(reviewing, expired) {
        const readout = reviewing ? current.feedback : current.initial;
        const { activeFrom, movesAt, expires } = timing();
        const moving = ["move", "protect"].includes(current.feedback.reason);
        const cards = reviewing
            ? metricsCard("维持原配额", current.initial.allocation, readout.keep_score)
            : metricsCard("按积压分配", current.arms.backlog.allocation, readout.backlog_score);
        const effectiveAt = reviewing && moving ? movesAt : activeFrom;
        get("comparison").innerHTML =
            '<div class="comparison-head"><h2>' + (reviewing ? '新告警后的方案复核' : '首次分配对照') + '</h2>' +
            '<span>模型预测 · T+' + effectiveAt + ' s 生效，T+' + expires + ' s 到期</span></div>' +
            '<div class="plans">' + cards +
            metricsCard(reviewing ? "复核选定的配额" : "云衡分配", readout.allocation, readout.score) + '</div>' +
            '<p class="note">' + (reviewing ? reasons[readout.reason] + ' 本次新增 ' + readout.fresh + ' 条观测。'
                : readout.score.meets_slo ? '先保住申请目标，再比较总失败数。' : '当前预算下显示预计申请完成率最高的方案。') + '</p>';

        const likely = Object.entries(readout.posterior).sort((a, b) => b[1] - a[1])[0];
        get("insight").textContent = expired
            ? "已收回本轮备用 CPU，后续请求按基础配额运行。"
            : "模型当前最可能的故障位置为" + (data.services[likely[0]] || "健康状态") + "（" + pct(likely[1]) + "）。";
    }

    function renderResults() {
        const rows = Object.entries(current.arms).map(([key, arm]) =>
            '<tr class="' + (key === "feedback" ? "featured" : "") + '"><th scope="row">' + data.policies[key] +
            '</th><td class="' + (arm.critical_rate < data.slo ? "warning" : "") + '">' + pct(arm.critical_rate) +
            '</td><td>' + arm.failed_by_route[2] + '</td><td>' + arm.failed + '</td><td>' +
            cores(arm.extra_used_core_seconds) + ' / ' + cores(arm.extra_granted_core_seconds) + '</td></tr>').join("");
        get("comparison").innerHTML = '<div class="comparison-head"><h2>四种策略的仿真结果</h2></div>' +
            '<div class="table-wrap"><table><thead><tr><th>策略</th><th>申请按时完成</th>' +
            '<th>查询失败</th><th>总失败</th><th>额外 CPU 核秒<br>消耗 / 授予</th></tr></thead><tbody>' +
            rows + '</tbody></table></div><p class="note">各策略重放同一批 ' + current.arms.none.requests +
            ' 次原始请求。备用 CPU 授予上限为 ' + data.budget.core_seconds + ' 核秒。</p>';
        const result = current.arms.feedback;
        get("result-critical").textContent = pct(result.critical_rate);
        get("result-query").textContent = result.failed_by_route[2];
        get("result-total").textContent = result.failed;
        get("insight").textContent = "同请求序列的健康基线为 " + pct(current.healthy_rate) + "。";
    }

    function renderState() {
        const { activeFrom, movesAt, expires } = timing();
        const overloaded = time >= current.fault_start && time < current.fault_end;
        const reviewing = time >= data.replan_at;
        const moving = ["move", "protect"].includes(current.feedback.reason);
        const phase = time >= data.horizon ? 3 : reviewing ? 2 : time >= data.initial_at ? 1 : 0;
        const applied = time >= activeFrom && time < expires;
        const expired = time >= expires;
        const switched = time >= movesAt && moving;
        const state = [phase, overloaded, applied, expired, switched].join("/");
        if (state === previousState) return;
        previousState = state;

        const assigned = switched ? current.feedback.allocation : current.initial.allocation;
        get("topology").dataset.overloaded = String(overloaded);
        get("topology").setAttribute("aria-hidden", String(phase === 3));
        get("outcome").setAttribute("aria-hidden", String(phase !== 3));
        for (const button of replay.querySelectorAll("[data-step]")) {
            button.setAttribute("aria-pressed", String(Number(button.dataset.step) === phase));
        }
        replay.querySelectorAll("[data-role]").forEach(node => {
            const roleIndex = Object.keys(data.services).indexOf(node.dataset.role);
            const amount = applied ? assigned[roleIndex] : 0;
            node.classList.toggle("hot", node.dataset.role === "placement" && overloaded);
            node.classList.toggle("allocated", amount > 0);
            node.style.setProperty("--quota", amount / data.budget.peak_cores);
            node.querySelector("em").textContent = amount ? "+" + amount + " 核" : "";
        });
        get("comparison").hidden = phase === 0;

        let title = overloaded ? "资源放置评估过载" : "算力申请正常";
        let record = overloaded ? "一处故障，两条影响路径" : "等待故障注入";
        if (phase === 0) {
            get("insight").textContent = overloaded
                ? "申请要等放置评估返回。状态查询和评估服务共用 CPU，也可能变慢。"
                : "算力申请经资源放置评估返回结果。回放从故障发生前开始。";
        } else if (phase === 3) {
            title = current.arms.feedback.critical_rate >= data.slo ? "算力申请达到目标" : "算力申请低于目标";
            record = "云衡策略结算";
            renderResults();
        } else {
            if (expired) {
                title = "备用 CPU 到期收回";
                record = "恢复基础配额";
            } else if (reviewing) {
                title = moving ? switched ? "新的备用配额已生效" : "收到新告警，决定转移 CPU" : "复核后维持原配额";
                record = "收到新告警后的判断";
            } else {
                title = applied ? "首次配额已生效" : "选定首次分配方案";
                record = "优先保障算力申请";
            }
            renderDecision(reviewing, expired);
        }
        get("stage-title").textContent = title;
        get("event-title").textContent = record;
    }

    function prepareMarkers() {
        const { activeFrom, movesAt, expires } = timing();
        const major = [current.fault_start, activeFrom, movesAt, expires];
        events = [...new Set([0, ...current.alert_windows.map(row => row.time), ...major,
            data.initial_at, data.replan_at, current.fault_end, data.horizon])].sort((a, b) => a - b);
        get("markers").replaceChildren(...events.filter(value => value > 0 && value < data.horizon).map(value => {
            const tick = document.createElement("span");
            tick.style.left = (100 * value / data.horizon) + "%";
            tick.classList.toggle("major", major.includes(value));
            return tick;
        }));
    }

    function renderControls() {
        get("play").textContent = frame !== null ? "暂停" : time === data.horizon ? "重新播放" : position > 0 ? "继续播放" : "播放案例";
        get("next").disabled = time === data.horizon;
    }

    function setPosition(value) {
        position = Math.min(data.horizon, Math.max(0, value));
        const nextTime = Math.floor(position);
        const changed = nextTime !== time;
        time = nextTime;
        if (changed || previousState === "") {
            get("clock").textContent = "T+" + String(time).padStart(2, "0") + " s";
            get("seek").value = time;
            renderTimeline();
            renderState();
        }
        const progress = 100 * (reducedMotion.matches ? time : position) / data.horizon;
        get("seek").parentElement.style.setProperty("--progress", progress + "%");
    }

    function stop() {
        if (frame !== null) cancelAnimationFrame(frame);
        frame = null;
        renderControls();
    }

    function playFrame(now) {
        setPosition((now - replayStart) / replaySpeed);
        if (position >= data.horizon) stop();
        else frame = requestAnimationFrame(playFrame);
    }

    function jump(value) {
        stop();
        setPosition(value);
        renderControls();
    }

    function renderDetails() {
        const stats = data.aggregates[current.profile];
        const rationale = document.createElement("p");
        rationale.textContent = "本流量组共 " + stats.cases + " 个配对案例。按总失败数比较，云衡反馈策略对按积压分配 " +
            stats.wins + " 胜、" + stats.ties + " 平、" + stats.losses + " 负。" +
            " 反馈策略有 " + stats.policies.feedback.critical_slo_met + "/" + stats.cases +
            " 个案例达到申请目标。当前案例流量摘要 SHA-256：" + current.trace_sha256;
        const routeTable = document.createElement("div");
        routeTable.className = "table-wrap";
        routeTable.innerHTML = '<table><caption>当前案例各接口失败数 / 请求数</caption><thead><tr><th>策略</th>' +
            Object.values(data.services).map(name => '<th scope="col">' + name + '</th>').join("") +
            '</tr></thead><tbody>' + Object.entries(current.arms).map(([policy, arm]) =>
                '<tr><th scope="row">' + data.policies[policy] + '</th>' +
                arm.failed_by_route.map((count, index) => '<td>' + count + ' / ' + current.requests_by_route[index] + '</td>').join("") +
                '</tr>').join("") + '</tbody></table>';
        const params = document.createElement("p");
        params.textContent = "备用 CPU 上限 " + data.budget.peak_cores + " 核，持续 " + data.budget.duration +
            " 秒，调整延迟 " + data.budget.activation_delay + " 秒。流量种子 " + current.traffic_seed +
            "，观测种子 " + current.sensor_seed + "。";
        get("details").replaceChildren(params, rationale, routeTable);
    }

    function reset() {
        stop();
        previousState = "";
        prepareMarkers();
        prepareTimeline();
        renderDetails();
        setPosition(0);
        renderControls();
    }

    function setProfile(preferredCase) {
        const cases = data.cases.filter(row => row.profile === get("profile").value);
        get("case").replaceChildren(...cases.map((row, index) => option(row.id, "第 " + (index + 1) + " 组")));
        current = cases.find(row => row.id === preferredCase) ?? cases[0];
        get("case").value = current.id;
        reset();
    }

    function start(model) {
        data = model;
        const labels = new Map(data.cases.map(row => [row.profile, row.label]));
        get("profile").replaceChildren(...Array.from(labels, ([value, label]) => option(value, label)));
        const demonstration = data.cases.find(row => row.id === "query-3") ?? data.cases[0];
        get("profile").value = demonstration.profile;
        get("profile").addEventListener("change", () => setProfile());
        get("case").addEventListener("change", () => {
            current = data.cases.find(row => row.id === get("case").value);
            reset();
        });
        get("target").textContent = pct(data.slo);
        get("deadline").textContent = data.deadline + " 秒内完成的算力申请占比";
        get("seek").max = data.horizon;
        get("seek").addEventListener("input", event => jump(Number(event.target.value)));
        get("play").addEventListener("click", () => {
            if (frame !== null) stop();
            else {
                if (position >= data.horizon) setPosition(0);
                replayStart = performance.now() - position * replaySpeed;
                frame = requestAnimationFrame(playFrame);
                renderControls();
            }
        });
        get("next").addEventListener("click", () => jump(events.find(value => value > position) ?? data.horizon));
        replay.querySelectorAll("[data-step]").forEach(button => button.addEventListener("click", () => {
            jump([current.fault_start, data.initial_at, data.replan_at, data.horizon][Number(button.dataset.step)]);
        }));
        document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
        setProfile(demonstration.id);
        get("workspace").hidden = false;
    }

    function renderLab(report) {
        if (!report?.completed) return;
        const totals = Object.entries(report.arms).map(([key, arm]) => {
            const request = arm.routes.request;
            const rate = request.requests ? pct((request.requests - request.failed) / request.requests) : "无请求";
            const cap = cores(arm.granted_extra_core_seconds);
            const process = Object.values(arm.process_cpu_core_seconds);
            const cpu = process.includes(null) ? "缺失" : cores(process.reduce((a, b) => a + b, 0));
            return '<tr><th scope="row">' + data.policies[key] + '</th><td>' + rate + '</td><td>' + arm.failed +
                '</td><td>' + cap + ' / ' + cpu + '</td><td>' + (arm.base_caps_restored ? "已核验" : "未核验") +
                '</td></tr>';
        }).join("");
        const profile = data.cases.find(row => row.profile === report.profile)?.label || report.profile;
        const wrapper = get("lab-content");
        const context = document.createElement("p");
        context.textContent = "Linux 容器实测 · " + profile + " · 同一请求序列下的四策略单轮对照。请求截止时间 " +
            report.request_deadline_seconds + " 秒，峰值额外配额 " + report.extra_cap_cores + " 核。下表记录实际授额时长和进程 CPU 消耗。";
        wrapper.innerHTML = '<div class="table-wrap"><table><thead><tr><th>策略</th><th>申请按时完成</th><th>总失败</th>' +
            '<th>CPU 核秒<br>额外授予 / 进程总消耗</th><th>配额恢复</th></tr></thead><tbody>' +
            totals + '</tbody></table></div>';
        wrapper.prepend(context);
        const link = document.createElement("a");
        link.download = "云衡-容器实测.json";
        link.href = window.zhidaReplayData ? "data:application/json;charset=utf-8," + encodeURIComponent(JSON.stringify(report)) : "/results/cloud-replay-containers.json";
        link.textContent = "下载容器原始记录";
        wrapper.append(link);
        get("lab").hidden = false;
    }

    function readResults(url) {
        return fetch(url).then(response => {
            if (!response.ok) throw new Error("Missing replay data");
            return response.json();
        });
    }

    let loading = false;
    function syncReplay() {
        if (replay.hidden) {
            if (frame !== null) stop();
            return;
        }
        if (loading || data) return;
        loading = true;
        const model = window.zhidaReplayData ?? readResults("/results/cloud-replay-simulation.json");
        Promise.resolve(model).then(result => {
            start(result);
            if (window.zhidaReplayData) renderLab(window.zhidaReplayLab);
            else readResults("/results/cloud-replay-containers.json").then(renderLab).catch(() => {});
        }).catch(() => { get("error").hidden = false; }).finally(() => { loading = false; });
    }

    window.addEventListener("hashchange", syncReplay);
    syncReplay();
})();
