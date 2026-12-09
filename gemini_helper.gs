/* GNS3 lab generator - Gemini helper (Google Apps Script).
   Keeps the Gemini key hidden. Setup: Project Settings > Script properties > add GEMINI_KEY.
   Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone. */

const PROMPT = `You are a Cisco networking lab expert. Read the student's practical question and, if given, the topology picture. Build a complete, working GNS3 lab that solves exactly that practical.
What to build (most important):
- Build ONLY the devices that the question writes or the picture draws. Do NOT add PCs, switches, servers or extra routers that are not there.
- If the question and picture show only routers, the lab has only routers: "pcs" must be []. Test reachability with pings between routers (use loopbacks if the question has them).
- Add PCs only when the question mentions PCs/hosts/LAN hosts or the picture draws them.
- If both a picture and text are given: take devices, wiring, interface names and IP addresses from the picture, and the tasks from the text. If they disagree, follow the text.
- Read every label in the picture carefully: device names, interface names (s0/0, f0/1, Gi0/0 ...), IPs, masks (/24 etc.), areas, AS numbers.
- Use exactly the device names, IP addresses, masks, AS numbers, areas, process ids, pool names and passwords given. Only invent values that are truly missing.
Hardware rules:
- Every router is a Cisco c3745 (IOS 12.4 adventerprisek9). Usable ports, short names: f0/0 f0/1 f1/0 f2/0 f3/0 f4/0 (FastEthernet) and s0/0 s0/1 s0/2 s0/3 (Serial). In configs write them as "interface fastethernet 1/0", "interface serial 0/0".
- Keep the question's interface names when they exist in this list. If the question uses one that does not exist (e.g. GigabitEthernet0/0, f0/2), use the nearest free port of the same kind and use that same port in both the config and the link.
- At most 10 routers. Each port used by at most one wire. Serial connects only to serial, Ethernet only to Ethernet.
- PCs (only when needed) are VPCS with one port e0, connected directly to a router FastEthernet port. There are no switches: if a switch is drawn, connect each PC on that LAN straight to the router (one PC per router port).
Config rules:
- Router config = plain IOS lines as typed after "configure terminal", with sub-commands indented by one space. Do NOT include enable, configure terminal, exit, end or write. Never use the character ~.
- Include hostname, every used interface with its address and "no shutdown", loopbacks if given, and everything the question asks (static routes, RIP, OSPF, EIGRP, BGP, NAT, ACL, MPLS, VPN, etc.) so the task really works.
- For IPv6 labs add "ipv6 unicast-routing" and also give each link an IPv4 address too, so interfaces come up reliably.
- PC config = VPCS lines, e.g. "ip 192.168.1.10 255.255.255.0 192.168.1.1" (IPv6: "ip 2001:db8:1::10/64").
Layout: give every device x and y from 0 to 100 that copy the picture's layout (or a clean layout if no picture).
Return ONLY JSON with this shape:
{"title": short practical title,
 "summary": 2-3 simple sentences explaining what the lab does,
 "routers": [{"name":"R1","x":20,"y":20,"config":"hostname R1\ninterface serial 0/0\n ip address 10.0.12.1 255.255.255.0\n no shutdown\n..."}],
 "pcs": [],
 "links": [{"a":"R1","pa":"s0/0","b":"R2","pb":"s0/0"}],
 "verify": [{"on":"R1","cmd":"show ip route","expect":"what to look for"}],
 "steps": ["short exam-answer steps, 5 to 8 items"]}`;

const MODELS = ["gemini-flash-latest", "gemini-3.5-flash-lite", "gemini-flash-lite-latest"];

function doPost(e) {
  try {
    const req = JSON.parse(e.postData.contents || "{}");
    const q = String(req.q || "").slice(0, 4000);
    const img = req.img && req.img.data ? req.img : null;
    if (!q && !img) return out({ error: "Type the question or add a picture first." });
    if (img && String(img.data).length > 8000000) return out({ error: "Picture is too big. Use a smaller screenshot." });
    const key = PropertiesService.getScriptProperties().getProperty("GEMINI_KEY");
    if (!key) return out({ error: "The helper has no GEMINI_KEY set." });
    const prompt = (typeof req.prompt === "string" && req.prompt.length > 200) ? req.prompt.slice(0, 20000) : PROMPT;
    const parts = [{ text: prompt + "\n\nSTUDENT QUESTION:\n" + (q || "(no text, use the picture)") }];
    if (img) parts.push({ inline_data: { mime_type: String(img.mime || "image/png"), data: String(img.data) } });
    const body = JSON.stringify({ contents: [{ role: "user", parts: parts }], generationConfig: { responseMimeType: "application/json", temperature: 0.2 } });
    let last = "";
    for (let i = 0; i < 6; i++) {
      if (i) Utilities.sleep(2000 * i);
      const r = UrlFetchApp.fetch("https://generativelanguage.googleapis.com/v1beta/models/" + MODELS[i % MODELS.length] + ":generateContent",
        { method: "post", contentType: "application/json", headers: { "x-goog-api-key": key }, payload: body, muteHttpExceptions: true });
      const code = r.getResponseCode();
      let j = {}; try { j = JSON.parse(r.getContentText()); } catch (x) {}
      if (code === 200) {
        const txt = ((j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || []).map(function (p) { return p.text || ""; }).join("");
        return out({ text: txt });
      }
      last = (j.error && j.error.message) || ("Gemini error " + code);
      if ([404, 429, 500, 502, 503, 504].indexOf(code) < 0) break;
    }
    return out({ error: last + " Please try again in a minute." });
  } catch (err) {
    return out({ error: "Helper error: " + err.message });
  }
}

function doGet() { return out({ ok: true, note: "GNS3 lab generator helper is running." }); }

function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
