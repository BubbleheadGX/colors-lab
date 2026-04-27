test("search returns seeded color", async () => {
  const response = await fetch(
    "http://localhost:8000/api/SearchColor.php",
    {
      method: "POST",
      headers: {
        "Content-Type":"application/json"
      },
      body: JSON.stringify({
        search:"Blue",
        userId:1
      })
    }
  );

  const data = await response.json();

  expect(data.error).toBe("");
  expect(data.results).toContain("Blue");
});