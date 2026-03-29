const http = require("http");
const crypto = require("crypto");
const { URL } = require("url");

const port = Number(process.env.PORT || 8081);
const secretKey = process.env.AUTH_STUB_JWT_SECRET_KEY || "local-dev-jwt-secret-key-1234567890";
const issuer = process.env.AUTH_STUB_JWT_ISSUER || "auth-service-local";
const defaultExpiresIn = Number(process.env.AUTH_STUB_DEFAULT_EXPIRES_IN || 3600);

function base64UrlEncode(value) {
  return Buffer.from(value)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function signJwt(payload) {
  const header = { alg: "HS256", typ: "JWT" };
  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  const content = `${encodedHeader}.${encodedPayload}`;

  const signature = crypto
    .createHmac("sha256", secretKey)
    .update(content)
    .digest("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  return `${content}.${signature}`;
}

function splitRoles(rawRoles) {
  if (!rawRoles) {
    return ["AGENT"];
  }

  return rawRoles
    .split(",")
    .map((role) => role.trim())
    .filter(Boolean);
}

function writeJson(response, statusCode, body) {
  response.writeHead(statusCode, { "Content-Type": "application/json" });
  response.end(JSON.stringify(body, null, 2));
}

function parseBody(request) {
  return new Promise((resolve, reject) => {
    let data = "";
    request.on("data", (chunk) => {
      data += chunk;
    });
    request.on("end", () => {
      if (!data) {
        resolve({});
        return;
      }

      try {
        resolve(JSON.parse(data));
      } catch (error) {
        reject(error);
      }
    });
    request.on("error", reject);
  });
}

async function handleToken(request, response, url) {
  let body = {};
  if (request.method === "POST") {
    try {
      body = await parseBody(request);
    } catch (_error) {
      writeJson(response, 400, { error: "Invalid JSON body." });
      return;
    }
  }

  const sub = body.sub || url.searchParams.get("sub") || "local-user";
  const roles = splitRoles(body.roles || url.searchParams.get("roles"));
  const authorities = Array.isArray(body.authorities)
    ? body.authorities
    : splitRoles(url.searchParams.get("authorities"));
  const expiresIn = Number(body.expiresIn || url.searchParams.get("expiresIn") || defaultExpiresIn);

  const now = Math.floor(Date.now() / 1000);
  const payload = {
    sub,
    iss: issuer,
    iat: now,
    exp: now + expiresIn,
    roles,
    authorities,
    client_id: "auth-service-stub"
  };

  writeJson(response, 200, {
    access_token: signJwt(payload),
    token_type: "Bearer",
    expires_in: expiresIn,
    issued_for: sub,
    roles,
    authorities
  });
}

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);

  if (request.method === "GET" && url.pathname === "/actuator/health") {
    writeJson(response, 200, { status: "UP", service: "auth-service-stub" });
    return;
  }

  if ((request.method === "GET" || request.method === "POST") && url.pathname === "/token") {
    await handleToken(request, response, url);
    return;
  }

  writeJson(response, 404, { error: "Not found" });
});

server.listen(port, () => {
  console.log(`auth-service-stub listening on port ${port}`);
});
