import { useMovies } from "../useMovies";

global.fetch = vi.fn(() =>
  Promise.resolve({
    ok: true,
    json: () =>
      Promise.resolve({
        page: 1,
        total_pages: 2,
        data: [{ Title: "Batman Begins", Year: "2005", imdbID: "tt0372784" }],
      }),
  })
) as any;

describe("useMovies composable", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("fetches and updates movie list successfully", async () => {
    const { fetchMovies, movies, currentPage, totalPages, error } = useMovies();

    await fetchMovies("Batman");

    expect(fetch).toHaveBeenCalledTimes(1);
    expect(movies.value[0].Title).toBe("Batman Begins");
    expect(currentPage.value).toBe(1);
    expect(totalPages.value).toBe(2);
    expect(error.value).toBeNull();
  });

  it("handles fetch error correctly", async () => {
    (fetch as any).mockImplementationOnce(() =>
      Promise.resolve({ ok: false, status: 500 })
    );

    const { fetchMovies, error } = useMovies();
    await fetchMovies("ErrorTest");

    expect(error.value).toContain("HTTP error 500");
  });
});
