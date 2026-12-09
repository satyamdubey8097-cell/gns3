/* GNS3 lab generator - Gemini helper (Google Apps Script).
   Keeps the Gemini key hidden. Setup: Project Settings > Script properties > add GEMINI_KEY.
   Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone. */

const PROMPT = `You are a Cisco networking lab expert. Build a complete, working GNS3 lab that solves the student's practical question (and topology picture if given).
Hardware rules:
- Every router is a Cisco c3745 (IOS 12.4 adventerprisek9). Usable ports, short names: f0/0 f0/1 f1/0 f2/0 f3/0 f4/0 (FastEthernet) and s0/0 s0/1 s0/2 s0/3 (Serial). In configs write them as "interface fastethernet 1/0", "interface serial 0/0".
- At most 10 routers. Each port used by at most one wire. Serial connects only to serial.
- PCs are VPCS with one port e0. Connect each PC directly to a router FastEthernet port. There are no switches: if the question shows a switch, connect one PC per LAN straight to the router.
- Use exactly the device names, IP addresses, masks, AS numbers, areas, process ids and passwords from the question or picture. If something is missing, choose sensible values.
Config rules:
- Router config = plain IOS lines as typed after "configure terminal". Do NOT include enable, configure terminal, end or write memory. Never use the character ~.
- Include hostname, every used interface with its address and "no shutdown", loopbacks if needed, and everything the question asks (routing protocol, NAT, ACL, VPN, etc.) so that full end-to-end reachability works.
- For IPv6 labs add "ipv6 unicast-routing" and also give each link an IPv4 address too, so interfaces come up reliably.
- PC config = VPCS lines, e.g. "ip 192.168.1.10 255.255.255.0 192.168.1.1" (IPv6: "ip 2001:db8:1::10/64").
Layout: give every device x and y from 0 to 100 that copy the picture's layout (or a clean layout if no picture).
Return ONLY JSON with this shape:
{"title": short practical title,
 "summary": 2-3 simple sentences explaining what the lab does,
 "routers": [{"name":"R1","x":20,"y":20,"config":"hostname R1\\ninterface serial 0/0\\n ip address 10.0.12.1 255.255.255.0\\n no shutdown\\n..."}],
 "pcs": [{"name":"PC1","x":5,"y":50,"config":"ip 192.168.1.10 255.255.255.0 192.168.1.1"}],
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
    const parts = [{ text: PROMPT + "\n\nSTUDENT QUESTION:\n" + (q || "(no text, use the picture)") }];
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
