/**
 * AffordMed Logging Middleware Implementation
 * Path: src/utils/logger.js
 */

const VALID_STACKS = ['backend', 'frontend'];
const VALID_LEVELS = ['debug', 'info', 'warn', 'error', 'fatal'];
const VALID_PACKAGES = [
  'cache', 'controller', 'cron_job', 'db', 'domain', 'handler', 'repository', 'route', 'service',
  'api', 'component', 'hook', 'page', 'state',
  'auth', 'config', 'middleware', 'utils', 'style'
];

class AffordMedLogger {
  constructor() {
    // Paste your exact token directly inside the template literal below
    this.authToken = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMzExY3MwMzAxMjlAbWFsbGFyZWRkeXVuaXZlcnNpdHkuYWMuaW4iLCJleHAiOjE3ODI4ODc2MzEsImlhdCI6MTc4Mjg4NjczMSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjBjMDk5MTE2LWFhNTgtNDZkZC05N2YxLTg2MzhlOWZjMWUyOSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImVsZXRpIHNtaXRoaWthIiwic3ViIjoiMDdmNGVhOTQtNDQ5MS00ZDdkLTg5MjMtYjkwZWE4N2JhN2MzIn0sImVtYWlsIjoiMjMxMWNzMDMwMTI5QG1hbGxhcmVkZHl1bml2ZXJzaXR5LmFjLmluIiwibmFtZSI6ImVsZXRpIHNtaXRoaWthIiwicm9sbE5vIjoiMjMxMWNzMDMwMTI5IiwiYWNjZXNzQ29kZSI6InhwUWRkZCIsImNsaWVudElEIjoiMDdmNGVhOTQtNDQ5MS00ZDdkLTg5MjMtYjkwZWE4N2JhN2MzIiwiY2xpZW50U2VjcmV0Ijoic3ZNV3hhY0pzWlNOTXNNViJ9.XReLmaOjbBy5hQmO720Hcyyinudy37ys9NkfzyGywwo`;
    this.endpoint = 'http://4.224.186.213/evaluation-service/logs';
  }

  async log(stack, level, pkg, message) {
    const normalizedStack = String(stack).toLowerCase();
    const normalizedLevel = String(level).toLowerCase();
    const normalizedPkg = String(pkg).toLowerCase();

    if (!VALID_STACKS.includes(normalizedStack) || 
        !VALID_LEVELS.includes(normalizedLevel) || 
        !VALID_PACKAGES.includes(normalizedPkg)) {
      return;
    }

    const payload = {
      stack: normalizedStack,
      level: normalizedLevel,
      package: normalizedPkg,
      message: message
    };

    console.log(`[${normalizedLevel.toUpperCase()}] [${normalizedPkg}] ${message}`);

    try {
      await fetch(this.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.authToken}` 
        },
        body: JSON.stringify(payload)
      });
    } catch (err) {
      console.error(`[Logger Connection Error]: ${err.message}`);
    }
  }

  async info(pkg, msg) { return this.log('frontend', 'info', pkg, msg); }
  async error(pkg, msg) { return this.log('frontend', 'error', pkg, msg); }
}

export const logger = new AffordMedLogger();