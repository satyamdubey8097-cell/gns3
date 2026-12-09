/* GNS3 project builder: lab object -> zip bytes. Works in browser and node. */
(function (root) {
  const PORT = {
    "f0/0": [0, 0], "f0/1": [0, 1], "f1/0": [1, 0], "f2/0": [2, 0], "f3/0": [3, 0], "f4/0": [4, 0],
    "s0/0": [0, 16], "s0/1": [0, 17], "s0/2": [0, 32], "s0/3": [0, 33], "e0": [0, 0]
  };
  const DROP = new Set(["enable", "configure terminal", "conf t", "end", "write memory", "write", "wr", "copy run start", "exit"]);
  const LS = "font-family: TypeWriter;font-size: 10.0;font-weight: bold;fill: #000000;fill-opacity: 1.0;";
  const DEF_IMAGE = "c3745-adventerprisek9-mz.124-25c.image";

  function normPort(p) {
    p = String(p || "").toLowerCase().replace(/\s+/g, "");
    p = p.replace(/^fastethernet/, "f").replace(/^fa/, "f").replace(/^serial/, "s").replace(/^se/, "s").replace(/^ethernet/, "e").replace(/^eth/, "e");
    if (p === "e0/0") p = "e0";
    return p;
  }
  function cleanCode(txt) {
    return String(txt || "").replace(/\r/g, "").replace(/~/g, "-").split("\n")
      .map(l => l.replace(/\s+$/, ""))
      .filter(l => l.trim() !== "" && l.trim() !== "!" && !DROP.has(l.trim().toLowerCase()));
  }
  function uuid() {
    if (root.crypto && root.crypto.randomUUID) return root.crypto.randomUUID();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => {
      const r = Math.random() * 16 | 0; return (c === "x" ? r : (r & 3 | 8)).toString(16);
    });
  }
  function safeName(s) { return (String(s || "GNS3 Lab").replace(/[\\/:*?"<>|~]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60)) || "GNS3 Lab"; }

  /* check a lab; returns list of problems (strings) */
  function validate(lab) {
    const errs = [], names = new Set(), used = new Set();
    const all = [...(lab.routers || []).map(r => ["router", r]), ...(lab.pcs || []).map(p => ["pc", p])];
    if (!(lab.routers || []).length) errs.push("No routers in the lab.");
    for (const [kind, n] of all) {
      if (!n.name || !/^[A-Za-z][A-Za-z0-9_-]{0,20}$/.test(n.name)) errs.push(`Bad device name "${n.name}".`);
      if (names.has(n.name)) errs.push(`Two devices are named ${n.name}.`);
      names.add(n.name); n._kind = kind;
    }
    const kindOf = Object.fromEntries(all.map(([k, n]) => [n.name, k]));
    for (const l of lab.links || []) {
      for (const [d, p] of [[l.a, l.pa], [l.b, l.pb]]) {
        const np = normPort(p);
        if (!kindOf[d]) { errs.push(`Link uses unknown device ${d}.`); continue; }
        if (kindOf[d] === "pc" && np !== "e0") errs.push(`${d}: a PC only has port e0 (got ${p}).`);
        if (kindOf[d] === "router" && (!PORT[np] || np === "e0")) errs.push(`${d}: port ${p} does not exist (use f0/0 f0/1 f1/0 f2/0 f3/0 f4/0 s0/0-s0/3).`);
        if (used.has(d + np)) errs.push(`${d} ${np} is used by two wires.`);
        used.add(d + np);
      }
      const ta = normPort(l.pa)[0], tb = normPort(l.pb)[0];
      if ((ta === "s") !== (tb === "s")) errs.push(`${l.a} ${l.pa} - ${l.b} ${l.pb}: serial must connect to serial.`);
    }
    return errs;
  }

  /* journal style: "exit" after every block (interface, router ...), no indentation */
  function journal(code) {
    const out = [];
    code.forEach((l, i) => {
      const sub = /^\s/.test(l), next = code[i + 1], nextSub = next !== undefined && /^\s/.test(next);
      out.push(l.trim());
      if (sub && !nextSub) out.push("exit");
      else if (!sub && nextSub === false && /^(interface|router|line)\s/i.test(l)) out.push("exit");
    });
    return out;
  }
  function routerCode(r) { const c = cleanCode(r.config); if (!c.some(l => /^hostname\s/i.test(l))) c.unshift("hostname " + r.name); return c; }

  /* lab -> {files:[[path, string]], folder} */
  function buildFiles(lab, opts) {
    opts = opts || {};
    const image = (opts.image || DEF_IMAGE).trim();
    const name = safeName(lab.title);
    const routers = lab.routers || [], pcs = lab.pcs || [];
    const ids = {}, files = [], nodes = [], allcfg = [], embed = {};
    const pos = layout(lab);
    routers.forEach((r, i) => {
      const id = ids[r.name] = uuid(), n = i + 1, [x, y] = pos[r.name];
      const used = (lab.links || []).flatMap(l => [[l.a, normPort(l.pa)], [l.b, normPort(l.pb)]]).filter(([d]) => d === r.name).map(([, p]) => p);
      const slot = k => (k <= 2 || used.includes("f" + k + "/0")) ? "NM-1FE-TX" : null;
      const wic1 = used.some(p => p === "s0/2" || p === "s0/3") || /serial\s*0\/[23]/i.test(r.config || "") ? "WIC-2T" : null;
      nodes.push({
        compute_id: "local", console: null, console_auto_start: true, console_type: "telnet", custom_adapters: [],
        first_port_name: null, height: 45, label: { rotation: 0, style: LS, text: r.name, x: 20, y: -25 }, locked: false, name: r.name,
        node_id: id, node_type: "dynamips", port_name_format: "Ethernet{0}", port_segment_size: 0,
        properties: {
          auto_delete_disks: true, aux: null, clock_divisor: 8, disk0: 0, disk1: 0, dynamips_id: n, exec_area: 64,
          idlemax: 500, idlepc: opts.idlepc || "", idlesleep: 30, image: image, image_md5sum: null, iomem: 5,
          mmap: true, nvram: 256, platform: "c3745", ram: 256, slot0: "GT96100-FE",
          slot1: slot(1), slot2: slot(2), slot3: slot(3), slot4: slot(4), sparsemem: true, system_id: "FTX0945W0MY", usage: "",
          wic0: "WIC-2T", wic1: wic1, wic2: null
        },
        symbol: ":/symbols/router.svg", template_id: null, width: 66, x: x, y: y, z: 1
      });
      const code = routerCode(r);
      const ban = ["enable", "configure terminal", ...journal(code), "end", "write"];
      const head = ["!", "no ip domain lookup", "line con 0", " exec-timeout 0 0", " logging synchronous", "!"];
      const cfgText = [...head, ...code, "!", "banner motd ~", ...ban, "~", "end", ""].join("\n");
      files.push([`${name}/project-files/dynamips/${id}/configs/i${n}_startup-config.cfg`, cfgText]);
      embed[id] = ["startup_config_content", cfgText];
      allcfg.push(r.name + "\n" + ban.join("\n") + "\n");
    });
    pcs.forEach(p => {
      const id = ids[p.name] = uuid(), [x, y] = pos[p.name];
      nodes.push({
        compute_id: "local", console: null, console_auto_start: true, console_type: "telnet", custom_adapters: [],
        first_port_name: null, height: 59, label: { rotation: 0, style: LS, text: p.name, x: 10, y: -25 }, locked: false, name: p.name,
        node_id: id, node_type: "vpcs", port_name_format: "Ethernet{0}", port_segment_size: 0, properties: {},
        symbol: ":/symbols/vpcs_guest.svg", template_id: null, width: 65, x: x, y: y, z: 1
      });
      const code = cleanCode(p.config);
      files.push([`${name}/project-files/vpcs/${id}/startup.vpc`, code.join("\n") + "\n"]);
      embed[id] = ["startup_script", code.join("\n") + "\n"];
      allcfg.push(p.name + "\n" + code.join("\n") + "\n");
    });
    const links = (lab.links || []).map(l => {
      const A = PORT[normPort(l.pa)], B = PORT[normPort(l.pb)];
      return {
        filters: {}, link_id: uuid(), link_style: {}, suspend: false, nodes: [
          { adapter_number: A[0], port_number: A[1], node_id: ids[l.a], label: { rotation: 0, style: LS, text: normPort(l.pa), x: 30, y: 20 } },
          { adapter_number: B[0], port_number: B[1], node_id: ids[l.b], label: { rotation: 0, style: LS, text: normPort(l.pb), x: 30, y: 20 } }]
      };
    });
    const proj = {
      auto_close: true, auto_open: false, auto_start: false, drawing_grid_size: 25, grid_size: 75, name: name,
      project_id: uuid(), revision: 9, scene_height: 1000, scene_width: 2000, show_grid: false, show_interface_labels: true,
      show_layers: false, snap_to_grid: false, supplier: null, topology: { computes: [], drawings: [], links: links, nodes: nodes },
      type: "topology", variables: null, version: "2.2.61", zoom: 100
    };
    files.unshift([`${name}/${name}.gns3`, JSON.stringify(proj, null, 4)]);
    const ver = (lab.verify || []).map(v => typeof v === "string" ? v : `${v.on ? "(" + v.on + ") " : ""}${v.cmd}${v.expect ? "   -> " + v.expect : ""}`);
    let txt = allcfg.join("\n");
    if (ver.length) txt += "\nVERIFICATION\n" + ver.join("\n") + "\n";
    files.push([`${name}/CONFIG - all routers.txt`, txt.replace(/\n/g, "\r\n")]);
    if (lab.steps && lab.steps.length || lab.summary) {
      files.push([`${name}/ANSWER - aim and steps.txt`, (`AIM: ${lab.title || ""}\r\n\r\n${lab.summary || ""}\r\n\r\nSTEPS\r\n` +
        (lab.steps || []).map((s, i) => `${i + 1}. ${s}`).join("\r\n") + "\r\n")]);
    }
    /* single .gns3 file with the configs embedded (no folder needed) */
    const solo = JSON.parse(JSON.stringify(proj));
    for (const nd of solo.topology.nodes) { const e = embed[nd.node_id]; if (e) nd.properties[e[0]] = e[1]; }
    return { folder: name, files: files, single: JSON.stringify(solo, null, 4) };
  }

  /* positions: use x,y 0-100 from lab, else circle */
  function layout(lab) {
    const all = [...(lab.routers || []), ...(lab.pcs || [])], out = {};
    const hasXY = all.every(n => Number.isFinite(+n.x) && Number.isFinite(+n.y) && n.x !== "" && n.y !== "" && n.x != null && n.y != null);
    all.forEach((n, i) => {
      if (hasXY) out[n.name] = [Math.round(+n.x * 9 - 450), Math.round(+n.y * 6 - 300)];
      else { const a = 2 * Math.PI * i / all.length - Math.PI / 2; out[n.name] = [Math.round(Math.cos(a) * 300), Math.round(Math.sin(a) * 220)]; }
    });
    return out;
  }

  /* minimal zip (store, no compression) */
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(b) { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zip(files) {
    const enc = new TextEncoder(), parts = [], central = []; let off = 0;
    const d = new Date(), dt = ((d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1)) & 0xFFFF,
      dd = (((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()) & 0xFFFF;
    for (const [path, content] of files) {
      const nm = enc.encode(path), data = typeof content === "string" ? enc.encode(content) : content, crc = crc32(data);
      const h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true);
      h.setUint16(10, dt, true); h.setUint16(12, dd, true); h.setUint32(14, crc, true); h.setUint32(18, data.length, true);
      h.setUint32(22, data.length, true); h.setUint16(26, nm.length, true); h.setUint16(28, 0, true);
      parts.push(new Uint8Array(h.buffer), nm, data);
      const c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true);
      c.setUint16(10, 0, true); c.setUint16(12, dt, true); c.setUint16(14, dd, true); c.setUint32(16, crc, true);
      c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, nm.length, true);
      c.setUint32(42, off, true);
      central.push(new Uint8Array(c.buffer), nm);
      off += 30 + nm.length + data.length;
    }
    const csize = central.reduce((s, a) => s + a.length, 0), e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true);
    e.setUint32(12, csize, true); e.setUint32(16, off, true);
    const all = [...parts, ...central, new Uint8Array(e.buffer)], out = new Uint8Array(all.reduce((s, a) => s + a.length, 0));
    let p = 0; for (const a of all) { out.set(a, p); p += a.length; }
    return out;
  }

  root.GNS3Gen = { validate, buildFiles, zip, normPort, cleanCode, PORT, DEF_IMAGE };
  if (typeof module !== "undefined") module.exports = root.GNS3Gen;
})(typeof window !== "undefined" ? window : globalThis);
