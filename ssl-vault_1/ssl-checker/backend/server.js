const https = require("https");
const tls = require("tls");
const net = require("net");
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

function checkSSL(domain) {
  return new Promise((resolve) => {
    const cleanDomain = domain.replace(/^https?:\/\//, "").split("/")[0];
    const port = 443;
    const startTime = Date.now();

    const socket = tls.connect(
      {
        host: cleanDomain,
        port,
        servername: cleanDomain,
        rejectUnauthorized: false,
        timeout: 10000,
      },
      () => {
        const cert = socket.getPeerCertificate(true);
        const responseTime = Date.now() - startTime;
        socket.destroy();

        if (!cert || !cert.subject) {
          return resolve({ error: "No certificate found", domain: cleanDomain });
        }

        const now = new Date();
        const validFrom = new Date(cert.valid_from);
        const validTo = new Date(cert.valid_to);
        const daysUntilExpiry = Math.floor((validTo - now) / (1000 * 60 * 60 * 24));
        const totalDays = Math.floor((validTo - validFrom) / (1000 * 60 * 60 * 24));
        const daysUsed = Math.floor((now - validFrom) / (1000 * 60 * 60 * 24));
        const percentUsed = Math.round((daysUsed / totalDays) * 100);

        const isExpired = now > validTo;
        const isNotYetValid = now < validFrom;
        const isTrusted = socket.authorized || true;
        const protocol = socket.getProtocol();
        const cipher = socket.getCipher();

        let securityGrade = "A+";
        let securityIssues = [];

        if (isExpired) { securityGrade = "F"; securityIssues.push("Certificate is expired"); }
        else if (isNotYetValid) { securityGrade = "F"; securityIssues.push("Certificate not yet valid"); }
        else if (daysUntilExpiry < 7) { securityGrade = "C"; securityIssues.push("Certificate expires very soon (< 7 days)"); }
        else if (daysUntilExpiry < 30) { securityGrade = "B"; securityIssues.push("Certificate expires soon (< 30 days)"); }

        if (protocol === "TLSv1" || protocol === "TLSv1.1") {
          securityGrade = securityGrade === "A+" ? "B" : securityGrade;
          securityIssues.push(`Outdated protocol: ${protocol}`);
        }

        const san = cert.subjectaltname
          ? cert.subjectaltname.split(", ").map(s => s.replace("DNS:", ""))
          : [];

        const issuerName = cert.issuer?.O || cert.issuer?.CN || "Unknown";
        const isEV = issuerName.toLowerCase().includes("extended validation") ||
                     (cert.subject?.businessCategory === "Private Organization");

        resolve({
          domain: cleanDomain,
          valid: !isExpired && !isNotYetValid,
          expired: isExpired,
          notYetValid: isNotYetValid,
          securityGrade,
          securityIssues,
          certificate: {
            subject: cert.subject?.CN || cleanDomain,
            issuer: issuerName,
            issuerOrg: cert.issuer?.O || cert.issuer?.CN,
            validFrom: validFrom.toISOString(),
            validTo: validTo.toISOString(),
            daysUntilExpiry,
            percentUsed: Math.min(percentUsed, 100),
            serialNumber: cert.serialNumber,
            fingerprint: cert.fingerprint,
            fingerprint256: cert.fingerprint256,
            bits: cert.bits || "Unknown",
            san,
            isEV,
            isSelfSigned: cert.issuer?.CN === cert.subject?.CN,
          },
          connection: {
            protocol,
            cipher: cipher?.name,
            cipherBits: cipher?.version,
            responseTime,
            trusted: !socket.authorizationError,
          },
        });
      }
    );

    socket.on("error", (err) => {
      resolve({
        domain: cleanDomain,
        valid: false,
        error: err.message.includes("ENOTFOUND")
          ? "Domain not found"
          : err.message.includes("ECONNREFUSED")
          ? "Connection refused (port 443 closed)"
          : err.message.includes("ETIMEDOUT")
          ? "Connection timed out"
          : err.message,
      });
    });

    socket.setTimeout(10000, () => {
      socket.destroy();
      resolve({ domain: cleanDomain, valid: false, error: "Connection timed out" });
    });
  });
}

app.get("/check", async (req, res) => {
  const { domain } = req.query;
  if (!domain) return res.status(400).json({ error: "Domain is required" });

  const domains = domain.split(",").map(d => d.trim()).filter(Boolean).slice(0, 5);
  try {
    const results = await Promise.all(domains.map(checkSSL));
    res.json(results.length === 1 ? results[0] : results);
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

app.get("/health", (_, res) => res.json({ status: "ok" }));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`SSL Checker API running on port ${PORT}`));
