import { mount } from "@vue/test-utils";
import SearchBar from "../SearchBar.vue";

describe("SearchBar.vue", () => {
  it("emits search event when input changes", async () => {
    const wrapper = mount(SearchBar);
    const input = wrapper.find("input");

    await input.setValue("Batman");
    await new Promise((r) => setTimeout(r, 350));

    expect(wrapper.emitted("search")).toBeTruthy();
    expect(wrapper.emitted("search")![0]).toEqual(["Batman"]);
  });
});
