const BASE = "http://localhost:3000";
const KEY = "medrano123";

let passed = 0;
let failed = 0;

function check(testName, condition) {
  if (condition) {
    console.log(`PASS - ${testName}`);
    passed++;
  } else {
    console.log(`FAIL - ${testName}`);
    failed++;
  }
}

async function request(method, path, body, key) {
  const headers = { "Content-Type": "application/json" };
  if (key) headers["x-api-key"] = key;
  const res = await fetch(BASE + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  return { status: res.status, data };
}

async function runTests() {
  console.log("Running API tests...\n");

  let r = await request("GET", "/api/tasks");
  check("GET /api/tasks returns 200 and a list", r.status === 200 && Array.isArray(r.data));

  r = await request("GET", "/api/tasks/999");
  check("GET unknown task returns 404", r.status === 404);

  r = await request("POST", "/api/tasks", { title: "Test task" });
  check("POST without API key returns 401", r.status === 401);

  r = await request("POST", "/api/tasks", { title: "" }, KEY);
  check("POST with empty title returns 400", r.status === 400);

  r = await request("POST", "/api/tasks", { title: "Test task" }, KEY);
  check("POST with key and title returns 201", r.status === 201 && r.data.title === "Test task");
  const newId = r.data.id;

  r = await request("PUT", `/api/tasks/${newId}`, { done: true }, KEY);
  check("PUT updates the task", r.status === 200 && r.data.done === true);

  r = await request("DELETE", `/api/tasks/${newId}`, null, KEY);
  check("DELETE removes the task", r.status === 200);

  r = await request("GET", "/api/unknown");
  check("Unknown route returns 404", r.status === 404);

  console.log(`\nResult: ${passed} passed, ${failed} failed`);
}

runTests().catch((error) => {
  console.log("Could not reach the server. Is it running?", error.message);
});