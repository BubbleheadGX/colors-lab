const API_URL = "http://localhost:8000/api/searchColors.php";

describe("COLORS API integration test", () => {
  test("searchColors.php returns a valid JSON response", async () => {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ search: "" }),
    });

    expect(response.ok).toBe(true);

    const data = await response.json();

    expect(data).toBeDefined();
    expect(typeof data).toBe("object");
  });
});