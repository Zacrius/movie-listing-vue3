import { useLocalStorage } from "../useLocalStorage";

describe("useLocalStorage composable", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("initializes from existing localStorage", () => {
    localStorage.setItem("favourites", JSON.stringify(["Batman"]));
    const favourites = useLocalStorage<string[]>("favourites", []);
    expect(favourites.value).toEqual(["Batman"]);
  });

  it("updates localStorage when state changes", async () => {
    const favourites = useLocalStorage<string[]>("favourites", []);
    favourites.value.push("Inception");

    await Promise.resolve(); // wait for watch flush

    const stored = JSON.parse(localStorage.getItem("favourites")!);
    expect(stored).toEqual(["Inception"]);
  });
});
